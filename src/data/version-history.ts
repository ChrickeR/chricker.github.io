/** What has changed in the paper, and when. Shared by the Version History
 *  page and the print edition, which used to keep their own copies and had
 *  already drifted apart once. */
export interface VersionEntry {
  date: string;
  note: string;
  /** Chapters the entry touched. Linked on the web, listed as plain titles in
   *  the book, where a URL would be no use to anybody holding it. The anchor
   *  is a heading id from the chapter itself, so a reader lands on the part
   *  that changed rather than at the top. */
  chapters?: { slug: string; title: string; anchor?: string }[];
}

export const versionHistory: VersionEntry[] = [
  {
    date: '2026-12-30',
    note: 'A new chapter on the second thing every organization has to cultivate: its ability to create value tomorrow. Work produces results and the competence future results depend on, and automation can take the first while quietly removing the conditions that produced the second. That accumulates as competence debt, and it arrives looking exactly like structural friction — fewer people equipped to decide, more questions travelling to the few who are. The chapter closes on the four places an organization can actually decide otherwise: its business cases, the design of the work, the route from junior to senior, and what it chooses to keep an eye on.',
    chapters: [
      { slug: 'the-ability-to-create-value-tomorrow', title: 'The Ability to Create Value Tomorrow' },
    ],
  },
  {
    date: '2026-09-16',
    note: 'A new chapter on what it costs to navigate an organization, and why AI has made that cost visible for the first time. The work harness — the structure people and agents both need to act — exists to make that navigation cheaper, so the question worth asking is not how much context an agent can be given, but how little anyone needs to make a good decision. Three chapters take the idea further.',
    chapters: [
      { slug: 'the-meter-was-always-running', title: 'The Meter Was Always Running' },
      { slug: 'owning-what-ai-cant', title: "Owning What AI Can't", anchor: 'keep-the-harness-thin' },
      {
        slug: 'reducing-friction',
        title: 'Reducing Friction',
        anchor: 'second-move-the-decision-to-the-information',
      },
      { slug: 'observing-organizations', title: 'Observing Organizations', anchor: 'handoff-loss' },
    ],
  },
  {
    date: '2026-08-20',
    note: 'Observing a system is a way of acting on it. Asking who owns something already starts the thing being measured, which costs the first reading some precision and is worth it — so the paper now says to read the trend rather than the level, and to expect it to move both ways.',
    chapters: [
      {
        slug: 'observing-organizations',
        title: 'Observing Organizations',
        anchor: 'what-these-are-and-are-not',
      },
      { slug: 'where-to-start', title: 'Where to Start', anchor: 'what-to-expect' },
      {
        slug: 'the-ten-minute-version',
        title: 'The Ten-Minute Version',
        anchor: 'if-you-keep-one-sentence',
      },
    ],
  },
  {
    date: '2026-08-14',
    note: 'Added a way to get a printed copy, and small editorial changes.',
  },
  {
    date: '2026-06-30',
    note: "Where this started. The site was rebuilt, the blog archive moved across with its original links intact, and the paper begun. What you are reading now is the First Public Draft — it has changed a good deal since, and it will keep changing. I have stopped listing each revision here; the draft status on every chapter says what it is, and the paper is more useful open and evolving than it would be finished and quiet.",
  },
];
