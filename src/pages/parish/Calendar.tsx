import { useTranslation } from "react-i18next";
import { DEMO_PARISH } from "../../demo/parishFixture";
import { ParishPage, Card, SectionTitle, Badge, tokens } from "./shared";

export default function ParishCalendar() {
  const { t } = useTranslation();
  const p = DEMO_PARISH;
  const totalGallons = p.waterZones.reduce((s, z) => s + z.monthlyGallons, 0);

  return (
    <ParishPage
      title={t("parish.calendar_title")}
      subtitle={`${t("parish.zone")} ${p.hardinessZone} · ${p.city}`}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 20 }}>
        {p.calendar.map((c) => (
          <Card key={c.id}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontWeight: 600 }}>
                <span style={{ color: tokens.primary }}>{c.dateLabel}</span> — {c.title}
              </span>
              <Badge
                label={t(`parish.calendar_${c.kind}`)}
                color={c.kind === "liturgical" ? tokens.warn : tokens.accent}
              />
            </div>
            <div style={{ fontSize: 14, marginTop: 4 }}>{c.note}</div>
          </Card>
        ))}
      </div>

      <SectionTitle>{t("parish.water_budget")}</SectionTitle>
      <p style={{ fontFamily: "Work Sans, sans-serif", color: tokens.muted, fontSize: 13, marginTop: -6 }}>
        {t("parish.water_total", { gallons: totalGallons })}
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {p.waterZones.map((z) => (
          <Card key={z.id}>
            <div style={{ fontWeight: 600 }}>{z.name}</div>
            <div style={{ fontSize: 13, color: tokens.muted, marginTop: 4, lineHeight: 1.6 }}>
              {z.method} · {z.schedule}
              <br />
              {t("parish.mulch")}: {z.mulch} · ~{z.monthlyGallons} {t("parish.gallons_month")}
            </div>
          </Card>
        ))}
      </div>
    </ParishPage>
  );
}
