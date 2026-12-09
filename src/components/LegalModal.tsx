import React, { useEffect } from 'react';
import { X, ShieldCheck, FileText, Timer } from 'lucide-react';
import { ImpressumContent, DatenschutzContent, ReservierungContent } from './LegalContent';

export type LegalTab = 'impressum' | 'datenschutz' | 'reservierung';

export interface LegalModalProps {
  isOpen: boolean;
  activeTab: LegalTab;
  onClose: () => void;
  onSelectTab: (tab: LegalTab) => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  isOpen,
  activeTab,
  onClose,
  onSelectTab,
}) => {
  useEffect(() => {
    if (!isOpen || typeof window === 'undefined') return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="legal-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="legal-modal-card">
        <div className="legal-modal-header">
          <div className="legal-modal-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'impressum'}
              className={`legal-tab-btn ${activeTab === 'impressum' ? 'active' : ''}`}
              onClick={() => onSelectTab('impressum')}
            >
              <FileText size={16} />
              <span>Impressum</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'datenschutz'}
              className={`legal-tab-btn ${activeTab === 'datenschutz' ? 'active' : ''}`}
              onClick={() => onSelectTab('datenschutz')}
            >
              <ShieldCheck size={16} />
              <span>Datenschutz</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'reservierung'}
              className={`legal-tab-btn ${activeTab === 'reservierung' ? 'active' : ''}`}
              onClick={() => onSelectTab('reservierung')}
            >
              <Timer size={16} />
              <span>Reservierungshinweise</span>
            </button>
          </div>

          <button
            type="button"
            className="legal-close-btn"
            onClick={onClose}
            aria-label="Fenster schließen"
            title="Schließen (ESC)"
          >
            <X size={20} />
          </button>
        </div>

        <div className="legal-modal-body">
          {activeTab === 'impressum' && <ImpressumContent />}
          {activeTab === 'datenschutz' && <DatenschutzContent />}
          {activeTab === 'reservierung' && <ReservierungContent />}
        </div>

        <div className="legal-modal-footer">
          <span className="legal-footer-brand">Café Praha Zittau • Innere Weberstraße 3 &amp; 8</span>
          <button type="button" className="btn-secondary legal-done-btn" onClick={onClose}>
            Verstanden &amp; schließen
          </button>
        </div>
      </div>
    </div>
  );
};
