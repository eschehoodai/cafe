export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'oeffnungszeiten',
    question: 'Wann hat das Café Praha in Zittau geöffnet?',
    answer:
      'Das Café Praha in Zittau hat täglich von Montag bis Sonntag durchgehend von 09:00 bis 18:00 Uhr geöffnet. Frühstück servieren wir täglich von 09:00 bis 11:00 Uhr sowie auf vorherige Reservierung.',
  },
  {
    id: 'lage-anfahrt',
    question: 'Wo genau befindet sich das Café Praha und wie sind die Park- und Anfahrtsmöglichkeiten?',
    answer:
      'Sie finden uns mitten im historischen Stadtkern von Zittau in der Inneren Weberstraße 3 & 8, 02763 Zittau. Die Altstadt führt zu Fuß direkt zu uns; PKW-Parkmöglichkeiten liegen in unmittelbarer Nähe im Zentrum und Fahrradstellplätze stehen direkt vor Ort zur Verfügung.',
  },
  {
    id: 'chlebicky-spezialitaeten',
    question: 'Was sind tschechische Chlebíčky und welche Spezialitäten bietet das Café Praha?',
    answer:
      'Chlebíčky sind traditionelle tschechische belegte Schnitten, die wir frisch mit Prager Schinken, hausgemachtem Kartoffelsalat, Eiersalat und knackiger Gurke anrichten. Dazu servieren wir Prager Kaffeespezialitäten (z. B. Wiener Melange, Lavendel-Latte und Rosenblüten-Latte) sowie böhmische Backkunst wie Větrník, Schichttorten und böhmische Schnecken.',
  },
  {
    id: 'tischreservierung',
    question: 'Wie kann ich im Café Praha einen Tisch reservieren?',
    answer:
      'Online können Sie direkt auf cafepraha.de/#reservierung Tische für 1 bis maximal 15 Personen mit mindestens 2 Stunden Vorlaufzeit buchen. Für kurzfristigere Besuche am selben Tag oder Gruppen über 15 Personen erreichen Sie uns telefonisch unter 03583 7964364 oder per E-Mail an kontakt@cafepraha.de.',
  },
  {
    id: 'fruehstueck-mittagstisch',
    question: 'Gibt es im Café Praha Frühstück und ein tschechisches Mittagessen?',
    answer:
      'Ja, täglich von 09:00 bis 11:00 Uhr bereiten wir frisches Frühstück zu – vom beliebten Café-Praha-Sandwich mit Spiegelei und Bacon über cremiges Rührei bis hin zu süßen und herzhaften Frühstückstellern. Außerdem steht ab dem 01.10. unser typisch tschechischer Mittagstisch wieder saisonal auf der Karte.',
  },
  {
    id: 'eis-eierkuchen',
    question: 'Welche Eissorten und warmen Süßspeisen werden angeboten?',
    answer:
      'An unserer Eistheke erwarten Sie 10 regelmäßig wechselnde handgemachte Eissorten – sowohl zum Mitnehmen als Eis auf die Hand als auch als kreative Eisbecher wie „Schleck das Glück“ oder Kinder-Eisbecher. Ergänzt wird das Angebot durch unsere Eierkuchen-Oase mit frisch gebackenen Palatschinken und Vanilleeis.',
  },
  {
    id: 'catering',
    question: 'Bietet das Café Praha Catering in Zittau und Umgebung an?',
    answer:
      'Ja, wir kreieren individuelles Catering für Firmenfeiern, Familienfeste und private Events in Zittau und der Region – mit frisch belegten Chlebíčky-Platten sowie einer Auswahl an tschechischen Kuchen und Feingebäck. Kontaktieren Sie uns zur persönlichen Beratung unter 03583 7964364 oder kontakt@cafepraha.de.',
  },
  {
    id: 'too-good-to-go',
    question: 'Kann man im Café Praha Überraschungstüten über „Too Good To Go“ abholen?',
    answer:
      'Ja, wir engagieren uns gegen Lebensmittelverschwendung und bieten über die App „Too Good To Go“ regelmäßig Überraschungstüten zu vergünstigten Preisen an. Enthalten ist je nach Tagesangebot eine leckere Mischung aus Chlebíčky-Schnitten, Kuchen oder belegten Baguettes zur Abholung im Café.',
  },
  {
    id: 'jobs-karriere',
    question: 'Sucht das Café Praha aktuell Mitarbeiter für Service, Barista oder Theke?',
    answer:
      'Ja, wir freuen uns über Verstärkung für Service, Barista und Theke – auch Quereinsteiger arbeiten wir herzlich ein. Die Arbeitszeiten liegen familienfreundlich zwischen 09:00 und 18:00 Uhr ohne Nacht- oder Spätschichten; bewerben können Sie sich in 60 Sekunden direkt unter cafepraha.de/jobs.',
  },
];
