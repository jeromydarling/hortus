/**
 * Parish garden paperwork pack — plot agreement + liability waiver (en/es),
 * gate/access rules, soil lead-test record, insurance checklist.
 * Plain language on purpose: a neighbor should be able to read this
 * standing at the garden gate. Parishes should have their diocese review
 * before first use.
 */

export const PLOT_AGREEMENT = {
  en: {
    title: "Parish Garden Plot Agreement",
    intro:
      "Welcome to the garden. This plot is a gift of the parish to you and your household for one growing season. A few simple agreements keep the garden good for everyone.",
    points: [
      "Tend your plot weekly. If you will be away more than two weeks, tell the garden steward so we can water for you.",
      "Grow food and flowers for your household. Please do not sell produce from your plot.",
      "Use only organic methods: no synthetic pesticides or herbicides. Ask the steward if you are unsure.",
      "Water with the drip system on the posted schedule. Report leaks the same day.",
      "Keep paths clear and take your trash and plant waste to the compost area.",
      "Children are welcome with an adult. Please supervise them around tools and water.",
      "If a plot is untended for four weeks without word, the parish may offer it to the next family on the waitlist.",
      "At season's end, clear your plot or renew with the steward for the next season.",
    ],
    closing:
      "We are glad you are here. The garden is open to neighbors of every faith and none. Come to workdays and harvest meals as you wish; there is no obligation beyond caring for your plot and one another.",
  },
  es: {
    title: "Acuerdo de Parcela del Jardín Parroquial",
    intro:
      "Bienvenido al jardín. Esta parcela es un regalo de la parroquia para usted y su familia por una temporada de cultivo. Algunos acuerdos sencillos mantienen el jardín bueno para todos.",
    points: [
      "Cuide su parcela cada semana. Si estará ausente más de dos semanas, avise al encargado del jardín para que podamos regar por usted.",
      "Cultive alimentos y flores para su familia. Por favor no venda productos de su parcela.",
      "Use solo métodos orgánicos: sin pesticidas ni herbicidas sintéticos. Pregunte al encargado si no está seguro.",
      "Riegue con el sistema de goteo en el horario publicado. Reporte fugas el mismo día.",
      "Mantenga los caminos libres y lleve su basura y desechos de plantas al área de composta.",
      "Los niños son bienvenidos con un adulto. Por favor supervíselos cerca de herramientas y agua.",
      "Si una parcela queda sin cuidar por cuatro semanas sin aviso, la parroquia puede ofrecerla a la siguiente familia en la lista de espera.",
      "Al final de la temporada, limpie su parcela o renueve con el encargado para la próxima temporada.",
    ],
    closing:
      "Nos alegra que esté aquí. El jardín está abierto a vecinos de toda fe y de ninguna. Venga a los días de trabajo y comidas de cosecha cuando desee; no hay obligación más allá de cuidar su parcela y cuidarnos unos a otros.",
  },
};

export const LIABILITY_WAIVER = {
  en: {
    title: "Garden Participation Waiver",
    body: "I understand that gardening involves ordinary risks (tools, sun, uneven ground, insects). I participate voluntarily and agree to follow the garden rules and the steward's safety guidance. I release the parish and its volunteers from liability for injury or loss arising from my participation, except in cases of gross negligence. I am responsible for children in my care. In an emergency, the parish may seek medical help for me and contact the person I name below.",
    fields: ["Full name", "Plot", "Phone", "Emergency contact", "Signature", "Date"],
  },
  es: {
    title: "Exención de Responsabilidad del Jardín",
    body: "Entiendo que la jardinería implica riesgos ordinarios (herramientas, sol, terreno irregular, insectos). Participo voluntariamente y acepto seguir las reglas del jardín y las indicaciones de seguridad del encargado. Libero a la parroquia y a sus voluntarios de responsabilidad por lesiones o pérdidas derivadas de mi participación, excepto en casos de negligencia grave. Soy responsable de los niños bajo mi cuidado. En una emergencia, la parroquia puede buscar ayuda médica para mí y contactar a la persona que nombro abajo.",
    fields: ["Nombre completo", "Parcela", "Teléfono", "Contacto de emergencia", "Firma", "Fecha"],
  },
};

export const GATE_RULES = [
  "Garden hours: dawn to dusk, seven days a week.",
  "Gate code is shared with plot holders only. Please do not share it beyond your household.",
  "Lock the gate when you leave if no one else is in the garden.",
  "No vehicles inside the garden. Wheelbarrows are in the tool shed.",
  "Dogs on leash are welcome on paths, not in beds.",
  "Report anything broken, leaking, or unsafe to the steward the same day.",
];

export const SOIL_LEAD_TEST_RECORD = {
  title: "Soil Lead-Test Record",
  why: "Urban parish land can carry lead from old paint and traffic. Test before growing food in native soil; raised beds with imported soil are the safe default until results are in.",
  fields: [
    "Date sampled",
    "Sample locations (bed / zone)",
    "Lab or test kit used",
    "Lead result (ppm) per location",
    "Action taken (raised beds / soil replacement / no action needed)",
    "Retest date",
  ],
  guidance:
    "EPA guidance: below 100 ppm is generally suitable for gardening; 100-400 ppm calls for raised beds, mulch cover, and washing produce; above 400 ppm, do not grow food in native soil. When in doubt, raised beds with clean imported soil.",
};

export const INSURANCE_CHECKLIST = [
  "Confirm with the diocesan insurance office that neighbor plot holders are covered under the parish policy.",
  "Signed plot agreement + waiver on file for every plot holder (en/es as needed).",
  "Steward and co-steward named in writing; pastor has their phone numbers.",
  "Tool shed inventory; power tools restricted to trained volunteers.",
  "Water shutoff location posted at the gate and in the shed.",
  "First aid kit and emergency contact sheet in the shed.",
  "Incident log started (date, what happened, who was told).",
  "Annual review date set with pastor and steward.",
];
