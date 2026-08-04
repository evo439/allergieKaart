import React from 'react';
import { downloadCardAsPNG, downloadCardAsPDF, printCardDirectly } from '../utils/exportCard';
import { Download, FileText, Image, Printer, X, CheckCircle, ShieldCheck } from 'lucide-react';

export default function ExportModal({ isOpen, onClose, targetLang }) {
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.65)',
      backdropFilter: 'blur(4px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100,
      padding: '1rem'
    }}>
      <div style={{
        background: '#ffffff',
        borderRadius: '20px',
        maxWidth: '480px',
        width: '100%',
        padding: '1.75rem',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        position: 'relative'
      }}>
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            background: '#f1f5f9',
            border: 'none',
            borderRadius: '50%',
            width: '2.2rem',
            height: '2.2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#64748b'
          }}
        >
          <X size={18} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{
            width: '3.5rem',
            height: '3.5rem',
            borderRadius: '50%',
            background: '#eff6ff',
            color: '#2563eb',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '0.75rem'
          }}>
            <ShieldCheck size={28} />
          </div>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.35rem', fontWeight: 800, color: '#0f172a' }}>
            Download & Print Opties
          </h3>
          <p style={{ fontSize: '0.875rem', color: '#64748b', marginTop: '4px' }}>
            Kies jouw gewenste formaat. Direct gratis te downloaden zonder watermerk!
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <button 
            onClick={() => { downloadCardAsPDF(); onClose(); }}
            className="btn-tool"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '1rem 1.25rem',
              borderRadius: '12px',
              border: '2px solid #2563eb',
              background: '#eff6ff',
              color: '#1e40af',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <FileText size={22} color="#2563eb" />
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '0.95rem' }}>A4 PDF Printblad (Wallet Size)</div>
                <div style={{ fontSize: '0.75rem', fontWeight: 500, color: '#3b82f6' }}>Met vouwlijn & snijtekens (Kredietkaartformaat)</div>
              </div>
            </div>
            <Download size={18} />
          </button>

          <button 
            onClick={() => { downloadCardAsPNG(); onClose(); }}
            className="btn-tool"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '1rem 1.25rem',
              borderRadius: '12px',
              border: '1.5px solid #cbd5e1',
              background: '#ffffff',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Image size={22} color="#64748b" />
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '0.95rem', color: '#1e293b' }}>Hoge Resolutie PNG Afbeelding</div>
                <div style={{ fontSize: '0.75rem', fontWeight: 500, color: '#64748b' }}>Ideaal om te bewaren op je telefoon</div>
              </div>
            </div>
            <Download size={18} />
          </button>

          <button 
            onClick={() => { printCardDirectly(); onClose(); }}
            className="btn-tool"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '1rem 1.25rem',
              borderRadius: '12px',
              border: '1.5px solid #cbd5e1',
              background: '#ffffff',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Printer size={22} color="#64748b" />
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '0.95rem', color: '#1e293b' }}>Direct Printen via Browser</div>
                <div style={{ fontSize: '0.75rem', fontWeight: 500, color: '#64748b' }}>Naar je thuis- of kantoorprinter sturen</div>
              </div>
            </div>
            <Printer size={18} />
          </button>
        </div>

        <div style={{ marginTop: '1.25rem', textAlign: 'center', fontSize: '0.75rem', color: '#94a3b8', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
          <CheckCircle size={14} color="#16a34a" /> 100% Gratis & Printklaar in {targetLang.toUpperCase()}
        </div>
      </div>
    </div>
  );
}
