import { useTranslation } from "react-i18next";
import { DEMO_PARISH } from "../../demo/parishFixture";
import { allocationCounts, orderWaitlist } from "../../services/parish";
import { ParishPage, Card, SectionTitle, Badge, kindColors, tokens } from "./shared";

export default function ParishPlots() {
  const { t } = useTranslation();
  const p = DEMO_PARISH;
  const counts = allocationCounts(p.totalPlots, p.policy);
  const nextNeighbor = orderWaitlist(p.waitlist, "neighbor")[0];

  return (
    <ParishPage
      title={t("parish.plots_title")}
      subtitle={`${p.name} · ${p.totalPlots} ${t("parish.stat_plots").toLowerCase()}`}
    >
      <Card>
        <div style={{ fontSize: 14, lineHeight: 1.7 }}>
          <strong>{t("parish.allocation_policy")}:</strong>{" "}
          {p.policy.neighborPct}% {t("parish.kind_neighbor")} ({counts.neighbor}) ·{" "}
          {p.policy.parishionerPct}% {t("parish.kind_parishioner")} ({counts.parishioner}) ·{" "}
          {p.policy.tithePct}% {t("parish.kind_tithe")} ({counts.tithe})
          <div style={{ color: tokens.muted, fontSize: 13 }}>{t("parish.allocation_note")}</div>
        </div>
      </Card>

      <SectionTitle>{t("parish.plots_title")}</SectionTitle>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {p.plots.map((plot) => (
          <Card key={plot.id}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontWeight: 600 }}>
                {plot.label} — {plot.gardener ?? t("parish.plot_open")}
              </span>
              <Badge label={t(`parish.kind_${plot.kind}`)} color={kindColors[plot.kind] ?? tokens.muted} />
            </div>
            <div style={{ fontSize: 13, color: tokens.muted, marginTop: 4 }}>
              {plot.crop ?? "—"} · {t(`parish.status_${plot.status}`)}
            </div>
          </Card>
        ))}
      </div>

      <SectionTitle>{t("parish.waitlist")}</SectionTitle>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {p.waitlist.map((w) => (
          <Card key={w.id}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontWeight: 600 }}>{w.name}</span>
              <Badge label={t(`parish.kind_${w.kind}`)} color={kindColors[w.kind] ?? tokens.muted} />
            </div>
            <div style={{ fontSize: 13, color: tokens.muted, marginTop: 4 }}>
              {t("parish.waiting_since")} {w.joinedAt}
              {nextNeighbor && w.id === nextNeighbor.id && (
                <span style={{ color: tokens.accent, fontWeight: 600 }}>
                  {" "}· {t("parish.next_neighbor_plot")}
                </span>
              )}
            </div>
          </Card>
        ))}
      </div>
    </ParishPage>
  );
}
