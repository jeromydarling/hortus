import { useTranslation } from "react-i18next";
import { DEMO_PARISH } from "../../demo/parishFixture";
import { ParishPage, Card, SectionTitle, tokens } from "./shared";

export default function ParishNeighbors() {
  const { t } = useTranslation();
  const p = DEMO_PARISH;

  return (
    <ParishPage title={t("parish.neighbors_title")} subtitle={t("parish.neighbors_subtitle")}>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 20 }}>
        {p.neighbors.map((n) => (
          <Card key={n.id}>
            <div style={{ fontWeight: 600, fontSize: 15 }}>
              {n.name} <span style={{ color: tokens.muted, fontWeight: 400 }}>· {t("parish.plot")} {n.plot}</span>
            </div>
            <div style={{ fontSize: 13, color: tokens.muted, marginTop: 4 }}>
              {n.language} · {t("parish.first_contact")} {n.firstContact}
            </div>
            <div style={{ fontSize: 14, marginTop: 6 }}>{n.note}</div>
          </Card>
        ))}
      </div>

      <SectionTitle>{t("parish.encounter_log")}</SectionTitle>
      <p style={{ fontFamily: "Work Sans, sans-serif", color: tokens.muted, fontSize: 13, marginTop: -6 }}>
        {t("parish.encounter_note")}
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {p.encounters.map((e) => (
          <Card key={e.id}>
            <div style={{ fontSize: 13, color: tokens.primary, fontWeight: 600 }}>
              {e.date} · {t(`parish.encounter_${e.kind}`)}
            </div>
            <div style={{ fontWeight: 600, marginTop: 2 }}>{e.who}</div>
            <div style={{ fontSize: 14, marginTop: 4 }}>{e.note}</div>
          </Card>
        ))}
      </div>
    </ParishPage>
  );
}
