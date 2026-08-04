import React from 'react';
import { ShieldAlert, Download, HeartHandshake } from 'lucide-react';

export default function Header({ onExport }) {
  return (
    <header className="app-header">
      <a href="#" className="header-brand">
        <div className="brand-icon">
          <ShieldAlert size={22} />
        </div>
        <span>TrustBite Card</span>
      </a>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <span className="header-badge">
          ✨ 24 Talen & Instant PDF
        </span>
        <button 
          className="btn-primary-action"
          onClick={onExport}
          style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
        >
          <Download size={16} />
          Download Kaart (Gratis)
        </button>
      </div>
    </header>
  );
}
