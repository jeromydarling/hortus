import { useState } from "react";
import { useTranslation } from "react-i18next";
import { DEMO_PARISH } from "../../demo/parishFixture";
import { buildParishReport } from "../../services/parish";
import {
  PLOT_AGREEMENT,
  LIABILITY_WAIVER,
  GATE_RULES,
  SOIL_LEAD_TEST_RECORD,
  INSURANCE_CHECKLIST,
} from "../../content/parishPaperwork";
import { ParishPage, Card, SectionTitle, tokens } from "./shared";

export default function ParishReport() {
  const { t, i18n } = useTranslation();
  const [showPaperwork, setShowPaperwork] = useState(false);
  const p = DEMO_PARISH;
  const r = buildParishReport(p.report);
  const lang = i18n.language.startsWith("es") ? "es" : "en";
  const agreement = PLOT_AGREEMENT[lang];
  const waiver = LIABILITY_WAIVER[lang];

  const rows: [string, string][] = [
    [t("parish.stat_plots"), String(r.totalPlots)],
    [t("parish.stat_neighbor_plots"), `${r.neighborPlots} (${r.neighborSharePct}%)`],
    [t("parish.kind_parishioner"), String(r.parishionerPlots)],
    [t("parish.kind_tithe"), String(r.tithePlots)],
    [t("parish.stat_pounds"), `${r.poundsDonated} lb`],
    [t("parish.stat_households"), String(r.householdsServed)],
    [t("parish.stat_volunteer_hours"), String(r.volunteerHours)],
    [t("parish.stat_encounters"), String(r.encounters)],
    [
      t("parish.laudato_actions"),
      `${r.laudatoActionsCompleted}/${r.laudatoActionsTotal} (${r.laudatoProgressPct}%)`,
    ],
  ];

  return (
    <ParishPage
      title={t("parish.report_title")}
      subtitle={`${p.name} · ${t("parish.report_subtitle")}`}
    >
      <Card>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 4 }}>
          {rows.map(([label, value]) => (
            <div
              key={label}
              style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}
            >
              <span style={{ color: tokens.muted }}>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 13, color: tokens.muted, marginTop: 14 }}>
          {t("parish.report_note")}
        </p>
      </Card>

      <SectionTitle>{t("parish.paperwork")}</SectionTitle>
      <button
        onClick={() => setShowPaperwork((s) => !s)}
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
          marginBottom: 12,
        }}
      >
        {showPaperwork ? t("parish.paperwork_hide") : t("parish.paperwork_show")}
      </button>

      {showPaperwork && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Card>
            <h3 style={{ margin: "0 0 8px", fontFamily: "Instrument Serif, serif" }}>{agreement.title}</h3>
            <p style={{ fontSize: 14 }}>{agreement.intro}</p>
            <ul style={{ fontSize: 14, lineHeight: 1.7, paddingLeft: 18 }}>
              {agreement.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p style={{ fontSize: 14 }}>{agreement.closing}</p>
          </Card>
          <Card>
            <h3 style={{ margin: "0 0 8px", fontFamily: "Instrument Serif, serif" }}>{waiver.title}</h3>
            <p style={{ fontSize: 14, lineHeight: 1.7 }}>{waiver.body}</p>
            <p style={{ fontSize: 13, color: tokens.muted }}>{waiver.fields.join(" · ")}</p>
          </Card>
          <Card>
            <h3 style={{ margin: "0 0 8px", fontFamily: "Instrument Serif, serif" }}>{t("parish.gate_rules")}</h3>
            <ul style={{ fontSize: 14, lineHeight: 1.7, paddingLeft: 18 }}>
              {GATE_RULES.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
          </Card>
          <Card>
            <h3 style={{ margin: "0 0 8px", fontFamily: "Instrument Serif, serif" }}>{SOIL_LEAD_TEST_RECORD.title}</h3>
            <p style={{ fontSize: 14 }}>{SOIL_LEAD_TEST_RECORD.why}</p>
            <p style={{ fontSize: 13, color: tokens.muted }}>{SOIL_LEAD_TEST_RECORD.fields.join(" · ")}</p>
            <p style={{ fontSize: 14 }}>{SOIL_LEAD_TEST_RECORD.guidance}</p>
          </Card>
          <Card>
            <h3 style={{ margin: "0 0 8px", fontFamily: "Instrument Serif, serif" }}>{t("parish.insurance_checklist")}</h3>
            <ul style={{ fontSize: 14, lineHeight: 1.7, paddingLeft: 18 }}>
              {INSURANCE_CHECKLIST.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>
        </div>
      )}
    </ParishPage>
  );
}
