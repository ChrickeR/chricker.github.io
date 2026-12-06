// The guides, newest first. /guides/ lists them and each language page reads
// its own entry, so titles, dates and addresses are written once.
export const guides = [
  {
    id: 'architecture-capability',
    date: '2026-09',
    pages: 34,
    en: {
      title: 'Architecture as an organizational capability',
      path: '/guides/architecture-as-an-organizational-capability/',
      date: 'September 2026',
      description: 'An illustrated, interactive guide to architecture as an organizational capability, and to building an architecture function (EA) that supports it.',
    },
    sv: {
      title: 'Arkitektur som organisatorisk förmåga',
      path: '/guides/arkitektur-som-organisatorisk-formaga/',
      date: 'september 2026',
      description: 'En illustrerad, interaktiv guide till arkitektur som organisatorisk förmåga, och till att bygga en arkitekturfunktion (EA) som stödjer den.',
    },
  },
] as const;
