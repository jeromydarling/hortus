import { supabase } from "@/integrations/supabase/client";

export {
  allocationCounts,
  buildParishReport,
  normalizePolicy,
  orderWaitlist,
  DEFAULT_POLICY,
} from "@/lib/parishAllocation";
export type {
  AllocationCounts,
  AllocationPolicy,
  GardenerKind,
  ParishReport,
  ParishReportInput,
  WaitlistEntry,
} from "@/lib/parishAllocation";

export const parishService = {
  async getById(parishId: string) {
    const { data, error } = await supabase
      .from("parishes")
      .select("*")
      .eq("id", parishId)
      .single();
    if (error) throw error;
    return data;
  },

  async listByDiocese(diocese: string) {
    const { data, error } = await supabase
      .from("parishes")
      .select("*")
      .eq("diocese", diocese)
      .order("name");
    if (error) throw error;
    return data;
  },

  async create(parish: Record<string, unknown>) {
    const { data, error } = await supabase
      .from("parishes")
      .insert(parish)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(parishId: string, updates: Record<string, unknown>) {
    const { data, error } = await supabase
      .from("parishes")
      .update(updates)
      .eq("id", parishId)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async getNeighborGardeners(parishId: string) {
    const { data, error } = await supabase
      .from("neighbor_gardeners")
      .select("*")
      .eq("parish_id", parishId)
      .order("first_contact_at", { ascending: true });
    if (error) throw error;
    return data;
  },

  async addNeighborGardener(gardener: Record<string, unknown>) {
    const { data, error } = await supabase
      .from("neighbor_gardeners")
      .insert(gardener)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async getEncounters(parishId: string, limit = 100) {
    const { data, error } = await supabase
      .from("encounter_log")
      .select("*")
      .eq("parish_id", parishId)
      .order("occurred_at", { ascending: false })
      .limit(limit);
    if (error) throw error;
    return data;
  },

  async logEncounter(encounter: Record<string, unknown>) {
    const { data, error } = await supabase
      .from("encounter_log")
      .insert(encounter)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async getLaudatoActions(parishId: string) {
    const { data, error } = await supabase
      .from("laudato_actions")
      .select("*")
      .eq("parish_id", parishId)
      .order("created_at", { ascending: true });
    if (error) throw error;
    return data;
  },

  async updateLaudatoAction(actionId: string, updates: Record<string, unknown>) {
    const { data, error } = await supabase
      .from("laudato_actions")
      .update(updates)
      .eq("id", actionId)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async getWaterZones(parishId: string) {
    const { data, error } = await supabase
      .from("water_zones")
      .select("*")
      .eq("parish_id", parishId)
      .order("name");
    if (error) throw error;
    return data;
  },

  async updateWaterZone(zoneId: string, updates: Record<string, unknown>) {
    const { data, error } = await supabase
      .from("water_zones")
      .update(updates)
      .eq("id", zoneId)
      .select()
      .single();
    if (error) throw error;
    return data;
  },
};
