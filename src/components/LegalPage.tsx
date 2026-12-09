import React from 'react';
import { ArrowLeft, FileText, ShieldCheck } from 'lucide-react';
import { AppRoute } from '../seo/siteConfig';
import { ImpressumContent, DatenschutzContent } from './LegalContent';

export interface LegalPageProps {
  tab: 'impressum' | 'datenschutz';
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ tab, onNavigate }) => {
  return (
    <section className="legal-page-section">
      <div className="container legal-page-container">
        <div className="jobs-top-nav">
          <a
            href="/"
            className="jobs-back-btn"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/', '#cafe');
            }}
          >
            <ArrowLeft size={16} />
            <span>Zurück zum Café Praha</span>
          </a>

          <div className="legal-page-switcher" role="navigation" aria-label="Rechtliche Seiten">
            <a
              href="/impressum"
              className={`legal-tab-btn ${tab === 'impressum' ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/impressum');
              }}
            >
              <FileText size={16} />
              <span>Impressum</span>
            </a>
            <a
              href="/datenschutz"
              className={`legal-tab-btn ${tab === 'datenschutz' ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/datenschutz');
              }}
            >
              <ShieldCheck size={16} />
              <span>Datenschutz</span>
            </a>
          </div>
        </div>

        <div className="legal-page-card">
          {tab === 'impressum' ? (
            <ImpressumContent headingAsPage />
          ) : (
            <DatenschutzContent headingAsPage />
          )}
        </div>
      </div>
    </section>
  );
};
