-- =============================================================================
-- Parish Garden Features
-- Parishes offering land as community gardens: neighbor plots, encounter
-- log, Laudato Si' actions, water zones. Additive only.
-- =============================================================================

-- Parishes: a parish garden ministry on parish land
CREATE TABLE public.parishes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  community_id uuid REFERENCES public.communities(id) ON DELETE SET NULL,
  land_id uuid REFERENCES public.lands(id) ON DELETE SET NULL,
  name text NOT NULL,
  city text,
  diocese text,
  pastoral_region text,
  pastor_name text,
  steward_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  steward_name text,
  pantry_partner text,
  laudato_status text DEFAULT 'not_started'
    CHECK (laudato_status IN ('not_started', 'in_progress', 'certified')),
  allocation_parishioner_pct numeric DEFAULT 40,
  allocation_neighbor_pct numeric DEFAULT 40,
  allocation_tithe_pct numeric DEFAULT 20,
  hardiness_zone text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
ALTER TABLE public.parishes ENABLE ROW LEVEL SECURITY;

CREATE POLICY parishes_select ON public.parishes
  FOR SELECT TO authenticated USING (true);
CREATE POLICY parishes_insert ON public.parishes
  FOR INSERT TO authenticated WITH CHECK (steward_id = auth.uid() OR public.is_admin_user(auth.uid()));
CREATE POLICY parishes_update ON public.parishes
  FOR UPDATE TO authenticated USING (steward_id = auth.uid() OR public.is_admin_user(auth.uid()));

-- Neighbor gardeners: plot holders from the block, parishioner or not.
-- The neighbor share of plots is the evangelism mechanism.
CREATE TABLE public.neighbor_gardeners (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  parish_id uuid NOT NULL REFERENCES public.parishes(id) ON DELETE CASCADE,
  plot_id uuid REFERENCES public.plots(id) ON DELETE SET NULL,
  display_name text NOT NULL,
  kind text NOT NULL DEFAULT 'neighbor' CHECK (kind IN ('neighbor', 'parishioner')),
  language text DEFAULT 'en',
  phone text,
  email text,
  first_contact_at date DEFAULT CURRENT_DATE,
  waitlist_joined_at date,
  status text DEFAULT 'active'
    CHECK (status IN ('waitlist', 'active', 'resting', 'moved_on')),
  agreement_signed_at date,
  waiver_signed_at date,
  notes text,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE public.neighbor_gardeners ENABLE ROW LEVEL SECURITY;

CREATE POLICY neighbor_gardeners_select ON public.neighbor_gardeners
  FOR SELECT TO authenticated USING (public.is_admin_user(auth.uid())
    OR EXISTS (SELECT 1 FROM public.parishes p WHERE p.id = parish_id AND p.steward_id = auth.uid()));
CREATE POLICY neighbor_gardeners_insert ON public.neighbor_gardeners
  FOR INSERT TO authenticated WITH CHECK (public.is_admin_user(auth.uid())
    OR EXISTS (SELECT 1 FROM public.parishes p WHERE p.id = parish_id AND p.steward_id = auth.uid()));
CREATE POLICY neighbor_gardeners_update ON public.neighbor_gardeners
  FOR UPDATE TO authenticated USING (public.is_admin_user(auth.uid())
    OR EXISTS (SELECT 1 FROM public.parishes p WHERE p.id = parish_id AND p.steward_id = auth.uid()));

-- Encounter log: welcome recorded, not outcomes. Encounter, not pressure.
CREATE TABLE public.encounter_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  parish_id uuid NOT NULL REFERENCES public.parishes(id) ON DELETE CASCADE,
  neighbor_gardener_id uuid REFERENCES public.neighbor_gardeners(id) ON DELETE SET NULL,
  kind text NOT NULL CHECK (kind IN
    ('garden_blessing', 'workday', 'harvest_meal', 'invitation', 'visit', 'other')),
  who text,
  notes text,
  occurred_at date DEFAULT CURRENT_DATE,
  logged_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE public.encounter_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY encounter_log_select ON public.encounter_log
  FOR SELECT TO authenticated USING (public.is_admin_user(auth.uid())
    OR EXISTS (SELECT 1 FROM public.parishes p WHERE p.id = parish_id AND p.steward_id = auth.uid()));
CREATE POLICY encounter_log_insert ON public.encounter_log
  FOR INSERT TO authenticated WITH CHECK (public.is_admin_user(auth.uid())
    OR EXISTS (SELECT 1 FROM public.parishes p WHERE p.id = parish_id AND p.steward_id = auth.uid()));

-- Laudato Si' actions: LSAP certification + grant/archdiocese reporting
CREATE TABLE public.laudato_actions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  parish_id uuid NOT NULL REFERENCES public.parishes(id) ON DELETE CASCADE,
  goal text NOT NULL,
  title text NOT NULL,
  status text DEFAULT 'planned'
    CHECK (status IN ('planned', 'in_progress', 'completed')),
  completed_at date,
  evidence_notes text,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE public.laudato_actions ENABLE ROW LEVEL SECURITY;

CREATE POLICY laudato_actions_select ON public.laudato_actions
  FOR SELECT TO authenticated USING (true);
CREATE POLICY laudato_actions_insert ON public.laudato_actions
  FOR INSERT TO authenticated WITH CHECK (public.is_admin_user(auth.uid())
    OR EXISTS (SELECT 1 FROM public.parishes p WHERE p.id = parish_id AND p.steward_id = auth.uid()));
CREATE POLICY laudato_actions_update ON public.laudato_actions
  FOR UPDATE TO authenticated USING (public.is_admin_user(auth.uid())
    OR EXISTS (SELECT 1 FROM public.parishes p WHERE p.id = parish_id AND p.steward_id = auth.uid()));

-- Water zones: drip zones, mulch status, monthly budget.
-- In Southern California water, not frost, is the binding constraint.
CREATE TABLE public.water_zones (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  parish_id uuid NOT NULL REFERENCES public.parishes(id) ON DELETE CASCADE,
  name text NOT NULL,
  method text DEFAULT 'drip' CHECK (method IN ('drip', 'soaker', 'sprinkler', 'hand')),
  schedule text,
  mulch_status text,
  monthly_gallons numeric,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE public.water_zones ENABLE ROW LEVEL SECURITY;

CREATE POLICY water_zones_select ON public.water_zones
  FOR SELECT TO authenticated USING (true);
CREATE POLICY water_zones_insert ON public.water_zones
  FOR INSERT TO authenticated WITH CHECK (public.is_admin_user(auth.uid())
    OR EXISTS (SELECT 1 FROM public.parishes p WHERE p.id = parish_id AND p.steward_id = auth.uid()));
CREATE POLICY water_zones_update ON public.water_zones
  FOR UPDATE TO authenticated USING (public.is_admin_user(auth.uid())
    OR EXISTS (SELECT 1 FROM public.parishes p WHERE p.id = parish_id AND p.steward_id = auth.uid()));

CREATE INDEX idx_neighbor_gardeners_parish ON public.neighbor_gardeners(parish_id);
CREATE INDEX idx_encounter_log_parish ON public.encounter_log(parish_id, occurred_at DESC);
CREATE INDEX idx_laudato_actions_parish ON public.laudato_actions(parish_id);
CREATE INDEX idx_water_zones_parish ON public.water_zones(parish_id);
