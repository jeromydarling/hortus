import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { DEMO_PARISH } from "../../demo/parishFixture";
import { allocationCounts, buildParishReport } from "../../services/parish";
import { ParishPage, Card, SectionTitle, tokens } from "./shared";

export default function ParishOverview() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const p = DEMO_PARISH;
  const counts = allocationCounts(p.totalPlots, p.policy);
  const report = buildParishReport(p.report);

  const stats: [string, string][] = [
    [t("parish.stat_plots"), String(report.totalPlots)],
    [t("parish.stat_neighbor_plots"), `${report.neighborPlots} (${report.neighborSharePct}%)`],
    [t("parish.stat_pounds"), `${report.poundsDonated} lb`],
    [t("parish.stat_households"), String(report.householdsServed)],
  ];

  const links: [string, string][] = [
    [t("nav.parish_plots"), "/app/parish/plots"],
    [t("nav.parish_neighbors"), "/app/parish/neighbors"],
    [t("nav.parish_calendar"), "/app/parish/calendar"],
    [t("nav.parish_report"), "/app/parish/report"],
  ];

  return (
    <ParishPage
      title={`${t("parish.title")} — ${p.name}`}
      subtitle={`${p.city} · ${p.diocese} · ${p.pastoralRegion}`}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 20 }}>
        <Card>
          <div style={{ fontSize: 14, lineHeight: 1.7 }}>
            <div><strong>{t("parish.pastor")}:</strong> {p.pastor}</div>
            <div><strong>{t("parish.steward")}:</strong> {p.steward} — {p.stewardRole}</div>
            <div><strong>{t("parish.pantry_partner")}:</strong> {p.pantryPartner}</div>
            <div><strong>{t("parish.laudato_status")}:</strong> {t(`parish.laudato_${p.laudatoStatus}`)} ({report.laudatoProgressPct}%)</div>
            <div><strong>{t("parish.land")}:</strong> {p.landNote} · Zone {p.hardinessZone}</div>
            <div>
              <strong>{t("parish.allocation")}:</strong>{" "}
              {counts.neighbor} {t("parish.kind_neighbor")} · {counts.parishioner}{" "}
              {t("parish.kind_parishioner")} · {counts.tithe} {t("parish.kind_tithe")}
            </div>
          </div>
        </Card>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 12 }}>
          {stats.map(([label, value]) => (
            <Card key={label}>
              <div style={{ fontSize: 24, fontWeight: 700, color: tokens.primary }}>{value}</div>
              <div style={{ fontSize: 12, color: tokens.muted }}>{label}</div>
            </Card>
          ))}
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {links.map(([label, route]) => (
            <button
              key={route}
              onClick={() => navigate(route)}
              style={{
                padding: "8px 14px",
                borderRadius: 8,
                border: `1px solid ${tokens.primary}`,
                background: "transparent",
                color: tokens.primary,
                fontFamily: "Work Sans, sans-serif",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <SectionTitle>{t("parish.steward_signals")}</SectionTitle>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {p.nriSignals.map((sig) => (
          <div
            key={sig.id}
            style={{
              backgroundColor: tokens.surface,
              borderLeft: `4px solid ${sig.type === "invitation_ready" ? tokens.accent : tokens.warn}`,
              borderRadius: 10,
              padding: 16,
              fontFamily: "Work Sans, sans-serif",
              fontSize: 14,
              color: tokens.text,
            }}
          >
            {sig.text}
          </div>
        ))}
      </div>
    </ParishPage>
  );
}
