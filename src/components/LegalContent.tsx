import React from 'react';
import { LEGAL_INFO, CAFE_INFO } from '../data/cafeData';

export const ImpressumContent: React.FC<{ headingAsPage?: boolean }> = ({ headingAsPage = false }) => {
  const Heading = headingAsPage ? 'h1' : 'h2';
  const SubHeading = headingAsPage ? 'h2' : 'h3';

  return (
    <div className="legal-doc-section">
      <Heading id={headingAsPage ? undefined : 'legal-modal-title'} className="legal-title">
        Impressum
      </Heading>
      <p className="legal-subtitle">Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG)</p>

      <div className="legal-grid">
        <div className="legal-card">
          <SubHeading>Betreiber &amp; Verantwortlichkeit</SubHeading>
          <p className="legal-company-name">{LEGAL_INFO.company}</p>
          <p>
            Salomonstraße 1<br />
            02826 Görlitz<br />
            Deutschland
          </p>
        </div>

        <div className="legal-card">
          <SubHeading>Vertretung &amp; Register</SubHeading>
          <p>
            <strong>Geschäftsführer:</strong> {LEGAL_INFO.managingDirector}<br />
            <strong>Handelsregister:</strong> {LEGAL_INFO.commercialRegister}<br />
            <strong>USt-IdNr.:</strong> {LEGAL_INFO.taxId}
          </p>
        </div>

        <div className="legal-card">
          <SubHeading>Standort Café Praha</SubHeading>
          <p>
            {CAFE_INFO.name}<br />
            {CAFE_INFO.address.street}<br />
            {CAFE_INFO.address.zip} {CAFE_INFO.address.city}
          </p>
        </div>

        <div className="legal-card">
          <SubHeading>Kontakt</SubHeading>
          <p>
            <strong>Telefon:</strong>{' '}
            <a href={`tel:${CAFE_INFO.contact.phone}`} className="legal-inline-link">
              {CAFE_INFO.contact.phoneDisplay}
            </a>
            <br />
            <strong>E-Mail Café:</strong>{' '}
            <a href={`mailto:${CAFE_INFO.contact.email}`} className="legal-inline-link">
              {CAFE_INFO.contact.email}
            </a>
            <br />
            <strong>Verwaltung:</strong>{' '}
            <a href={`mailto:${LEGAL_INFO.managementEmail}`} className="legal-inline-link">
              {LEGAL_INFO.managementEmail}
            </a>
          </p>
        </div>
      </div>

      <div className="legal-notice-block">
        <SubHeading>Verbraucherstreitbeilegung &amp; Universalschlichtungsstelle</SubHeading>
        <p>
          Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
          Verbraucherschlichtungsstelle teilzunehmen.
        </p>
        <p>
          Plattform der EU-Kommission zur Online-Streitbeilegung:{' '}
          <a
            href="https://ec.europa.eu/consumers/odr"
            target="_blank"
            rel="noopener noreferrer"
            className="legal-inline-link"
          >
            https://ec.europa.eu/consumers/odr
          </a>
        </p>
      </div>
    </div>
  );
};

export const DatenschutzContent: React.FC<{ headingAsPage?: boolean }> = ({ headingAsPage = false }) => {
  const Heading = headingAsPage ? 'h1' : 'h2';
  const SubHeading = headingAsPage ? 'h2' : 'h3';

  return (
    <div className="legal-doc-section">
      <Heading id={headingAsPage ? undefined : 'legal-modal-title'} className="legal-title">
        Datenschutzerklärung
      </Heading>
      <p className="legal-subtitle">Informationen zur Verarbeitung Ihrer personenbezogenen Daten gemäß DSGVO</p>

      <div className="legal-text-flow">
        <SubHeading>1. Verantwortliche Stelle</SubHeading>
        <p>
          Verantwortlich für die Datenverarbeitung auf dieser Website ist die{' '}
          <strong>{LEGAL_INFO.company}</strong>, vertreten durch den Geschäftsführer{' '}
          {LEGAL_INFO.managingDirector}, {LEGAL_INFO.address} (Standort Café: {LEGAL_INFO.venueAddress}).
          Bei Fragen erreichen Sie uns unter{' '}
          <a href={`mailto:${CAFE_INFO.contact.email}`} className="legal-inline-link">
            {CAFE_INFO.contact.email}
          </a>
          .
        </p>

        <SubHeading>2. Tischreservierung, Bewerbung &amp; Kontaktaufnahme</SubHeading>
        <p>
          Wenn Sie über unser Online-Reservierungsformular einen Tisch anfragen oder uns über das
          Schnellbewerbungsformular kontaktieren, werden Ihre Angaben (Name, Telefonnummer, ggf. E-Mail-Adresse,
          Datum, Uhrzeit, Personenzahl, Arbeitszeitmodell und optionale Notizen) zum Zweck der Bearbeitung
          Ihrer Reservierung bzw. Bewerbung verarbeitet. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO
          (Durchführung vorvertraglicher Maßnahmen).
        </p>
        <p>
          Die Daten werden ausschließlich zur Bearbeitung Ihres Anliegens verwendet und nicht an
          unbeteiligte Dritte weitergegeben. Nach Erledigung werden die Daten gemäß den gesetzlichen
          Aufbewahrungsfristen gelöscht.
        </p>

        <SubHeading>3. Server-Log-Dateien</SubHeading>
        <p>
          Der Webserver erhebt und speichert automatisch Informationen in sogenannten Server-Log-Dateien
          (z. B. Browsertyp, Betriebssystem, Referrer URL, IP-Adresse, Uhrzeit der Serveranfrage). Diese
          Daten sind technisch erforderlich, um die Website sicher auszuliefern (Art. 6 Abs. 1 lit. f DSGVO).
        </p>

        <SubHeading>4. Ihre Rechte</SubHeading>
        <p>
          Sie haben jederzeit das Recht auf Auskunft über Ihre gespeicherten personenbezogenen Daten,
          deren Berichtigung, Löschung oder Einschränkung der Verarbeitung sowie das Recht auf
          Datenübertragbarkeit und Beschwerde bei der zuständigen Datenschutz-Aufsichtsbehörde.
        </p>
      </div>
    </div>
  );
};

export const ReservierungContent: React.FC = () => (
  <div className="legal-doc-section">
    <h2 id="legal-modal-title" className="legal-title">
      Reservierungs- &amp; Servicehinweise
    </h2>
    <p className="legal-subtitle">Alles Wichtige für Ihren Besuch im Café Praha Zittau</p>

    <div className="legal-text-flow">
      <div className="legal-highlight-box">
        <p>
          <strong>Mindestvorlaufzeit:</strong> Online-Tischreservierungen sind bequem mit einem
          Vorlauf von mindestens <strong>2 Stunden</strong> vor dem gewünschten Termin möglich.
        </p>
        <p>
          <strong>Kurzfristige Termine:</strong> Möchten Sie noch heute innerhalb der nächsten
          2 Stunden vorbeikommen? Rufen Sie uns bitte direkt an:{' '}
          <a href={`tel:${CAFE_INFO.contact.phone}`} className="legal-inline-link">
            {CAFE_INFO.contact.phoneDisplay}
          </a>
          .
        </p>
      </div>

      <h3>Vorlaufzeit für Online-Reservierungen</h3>
      <p>
        Damit wir Ihren Tisch mit genügend Liebe zum Detail vorbereiten und im hektischen Café-Betrieb
        zuverlässig koordinieren können, gilt für Online-Reservierungen eine Mindestvorlaufzeit von
        2 Stunden.
      </p>

      <h3>Gruppengröße &amp; Feierlichkeiten</h3>
      <p>
        Über das Online-Formular reservieren wir automatisch für{' '}
        <strong>1 bis maximal 15 Personen</strong>. Planen Sie eine größere Familienfeier, ein
        Firmentreffen oder individuelles Catering? Kontaktieren Sie uns gerne telefonisch oder per
        E-Mail.
      </p>

      <h3>Frühstück &amp; Mittagstisch</h3>
      <p>
        Frühstück servieren wir täglich von <strong>09:00 bis 11:00 Uhr</strong> (sowie auf
        vorherige Reservierung). Unser typisch tschechischer Mittagstisch steht ab dem 01.10.
        wieder saisonal für Sie bereit.
      </p>

      <h3>Stornierung</h3>
      <p>
        Sollten Sie einmal verhindert sein, geben Sie uns bitte kurz telefonisch unter{' '}
        {CAFE_INFO.contact.phoneDisplay} oder per E-Mail an {CAFE_INFO.contact.email} Bescheid,
        damit wir den Tisch für andere Gäste freigeben können.
      </p>
    </div>
  </div>
);
