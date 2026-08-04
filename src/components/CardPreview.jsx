import React, { useState } from 'react';
import { getLanguageByCode } from '../data/languages';
import { getTranslation } from '../data/translations';
import { ALLERGENS, TREE_NUTS_LIST, getIconForTag } from '../data/allergens';
import { KITCHEN_RULES, KITCHEN_RULES_TITLE } from '../data/kitchenRules';
import { 
  AlertTriangle, 
  Download, 
  ShieldAlert, 
  Droplet, 
  Cookie, 
  Soup, 
  Wheat, 
  Sparkles, 
  Ban, 
  Wind,
  PhoneCall 
} from 'lucide-react';

export default function CardPreview({
  targetLang,
  userName,
  selectedAllergens,
  selectedNuts,
  selectedKitchenRules,
  isSevere,
  customTags,
  customNote,
  emergencyInfo,
  kitchenTip,
  onExport
}) {
  const [viewSide, setViewSide] = useState('front'); // 'front', 'back', 'fold'

  const langObj = getLanguageByCode(targetLang);
  const t = getTranslation(targetLang);

  // Get active allergen objects
  const activeAllergens = ALLERGENS.filter(a => selectedAllergens.includes(a.id));

  // Collect forbidden tags
  const defaultForbiddenItems = activeAllergens.flatMap(a => {
    if (a.id === 'treenut') {
      // Filter by selected nuts
      const nutObjects = TREE_NUTS_LIST.filter(n => selectedNuts.includes(n.id));
      return nutObjects.map(n => {
        const nutName = n.name[targetLang] || n.name['en'] || n.name['nl'];
        return {
          text: nutName,
          icon: 'Ban'
        };
      });
    }
    const tagsForLang = a.defaultTags[targetLang] || a.defaultTags['en'] || a.defaultTags['nl'];
    return tagsForLang.map(label => ({
      text: label,
      icon: getIconForTag(label)
    }));
  });

  const allForbiddenItems = [
    ...defaultForbiddenItems,
    ...customTags.map(ct => ({ text: ct.text, icon: 'Ban' }))
  ];

  // Primary allergen for header icon & name
  const primaryAllergenName = activeAllergens.map(a => a.name[targetLang] || a.name['nl'] || a.name['en']).join(' & ');

  // Active Kitchen Rules objects
  const activeKitchenRules = KITCHEN_RULES.filter(r => selectedKitchenRules.includes(r.id));
  const kitchenRulesHeader = KITCHEN_RULES_TITLE[targetLang] || KITCHEN_RULES_TITLE['en'] || KITCHEN_RULES_TITLE['nl'];

  const renderTagIcon = (iconName) => {
    switch (iconName) {
      case 'Droplet': return <Droplet size={12} />;
      case 'Cookie': return <Cookie size={12} />;
      case 'Soup': return <Soup size={12} />;
      case 'Sparkles': return <Sparkles size={12} />;
      case 'Wheat': return <Wheat size={12} />;
      default: return <Ban size={12} />;
    }
  };

  const renderRuleCardIcon = (iconName) => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles size={14} color="#0284c7" />;
      case 'Ban': return <Ban size={14} color="#ea580c" />;
      case 'Droplet': return <Droplet size={14} color="#d97706" />;
      case 'Wind': return <Wind size={14} color="#0891b2" />;
      case 'Cookie': return <Cookie size={14} color="#b45309" />;
      default: return <Sparkles size={14} />;
    }
  };

  const renderFrontCard = (isExport = false) => (
    <div className={`trustbite-card ${isExport ? 'export-card-frame' : ''}`}>
      {/* Red Alert Header */}
      <div className="card-header-bar">
        <div className="header-warning-title">
          <AlertTriangle size={18} />
          <span>{t.alertHeader}</span>
        </div>
        <div className="flag-badge" title={langObj.name}>
          {langObj.flag}
        </div>
      </div>

      {/* Card Content Body */}
      <div className="card-body">
        {/* Primary Allergen Graphic */}
        <div className="allergen-hero-box">
          <div className="allergen-circle-icon">
            <ShieldAlert size={48} />
          </div>
          <span className="allergen-hero-title">
            {primaryAllergenName}
          </span>
        </div>

        {/* Main Statement */}
        <div className="main-statement-box">
          <p className="main-statement-label">
            {isSevere ? t.severeAllergyTo : t.iHaveAllergyTo}
          </p>
          <p className="main-statement-highlight">
            {primaryAllergenName}.
            {userName && <span style={{ fontSize: '1rem', fontWeight: 600, color: '#64748b', display: 'block', marginTop: '2px' }}>({userName})</span>}
          </p>
        </div>

        {/* Forbidden Ingredients Dashed Container */}
        <div className="forbidden-box">
          <div className="forbidden-box-header">
            <Ban size={15} />
            <span>{t.forbiddenIngredients}</span>
          </div>

          <div className="forbidden-items-grid">
            {allForbiddenItems.map((item, idx) => (
              <div key={idx} className="forbidden-item-cell">
                <div className="item-icon-wrap">
                  {renderTagIcon(item.icon)}
                </div>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Kitchen Rules Card Grid (Matching Image Visuals) */}
        {activeKitchenRules.length > 0 && (
          <div style={{
            marginTop: '0.85rem',
            padding: '0.75rem',
            background: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: '12px'
          }}>
            <p style={{
              fontSize: '0.75rem',
              fontWeight: 700,
              color: '#1e293b',
              marginBottom: '0.5rem',
              lineHeight: 1.3
            }}>
              {kitchenRulesHeader}
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '0.4rem'
            }}>
              {activeKitchenRules.map((rule) => {
                const ruleText = rule.title[targetLang] || rule.title['en'] || rule.title['nl'];
                return (
                  <div
                    key={rule.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      padding: '0.4rem 0.5rem',
                      background: '#ffffff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      boxShadow: '0 1px 2px rgba(0,0,0,0.03)',
                      minWidth: 0
                    }}
                  >
                    <div style={{
                      width: '22px',
                      height: '22px',
                      borderRadius: '50%',
                      background: '#f1f5f9',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      {renderRuleCardIcon(rule.icon)}
                    </div>
                    <span style={{
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      color: '#334155',
                      lineHeight: 1.2,
                      minWidth: 0,
                      overflowWrap: 'break-word',
                      wordBreak: 'break-word'
                    }}>
                      {ruleText}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Severity Warning Footer */}
        <div className="severity-warning-footer" style={{ marginTop: '0.85rem' }}>
          <AlertTriangle size={16} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
          {isSevere ? t.disclaimerSevere : t.disclaimerMild}
        </div>

        {/* Kitchen / Custom tip note */}
        {kitchenTip && (
          <div className="kitchen-tip-box" style={{ marginTop: '0.6rem' }}>
            <strong>💡 Extra note:</strong> {kitchenTip}
          </div>
        )}

        {/* Emergency Contact section if provided */}
        {emergencyInfo && (
          <div className="emergency-note-box" style={{ marginTop: '0.6rem' }}>
            <PhoneCall size={14} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
            <strong>{t.emergencyContact}</strong> {emergencyInfo}
          </div>
        )}
      </div>
    </div>
  );

  const renderBackCard = (isExport = false) => (
    <div className={`trustbite-card ${isExport ? 'export-card-frame' : ''}`}>
      <div className="card-header-bar" style={{ background: '#1e293b' }}>
        <div className="header-warning-title">
          <ShieldAlert size={18} />
          <span>{t.backLabel} — TRUSTBITE CARD</span>
        </div>
        <div className="flag-badge">{langObj.flag}</div>
      </div>

      <div className="card-back-body">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 800, color: '#0f172a' }}>
            {t.thankYou}
          </h4>
          <p style={{ fontSize: '0.9rem', color: '#334155', lineHeight: 1.5 }}>
            This card was created to inform restaurant staff, chefs, and servers about severe food allergies while traveling.
          </p>

          {customNote ? (
            <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px', border: '1.5px solid #e2e8f0' }}>
              <strong style={{ fontSize: '0.85rem', color: '#64748b', display: 'block', marginBottom: '4px' }}>
                {t.personalNote}
              </strong>
              <p style={{ fontSize: '0.95rem', fontWeight: 600, color: '#1e293b' }}>
                "{customNote}"
              </p>
            </div>
          ) : (
            <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px', border: '1px dashed #cbd5e1', color: '#64748b', fontSize: '0.85rem' }}>
              Standard translation card — Print format: Wallet credit-card size (85.6mm x 53.98mm folded).
            </div>
          )}
        </div>

        <div className="card-footer-branding">
          <span>Verified Print Format</span>
          <span style={{ fontWeight: 700, color: '#0f172a' }}>TrustBite Replica Card</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="preview-container">
      {/* Top Controls Toolbar */}
      <div className="preview-toolbar">
        <div className="toolbar-group">
          <button 
            className={`btn-tool ${viewSide === 'front' ? 'active' : ''}`}
            onClick={() => setViewSide('front')}
          >
            Voorkant
          </button>
          <button 
            className={`btn-tool ${viewSide === 'back' ? 'active' : ''}`}
            onClick={() => setViewSide('back')}
          >
            Achterkant
          </button>
          <button 
            className={`btn-tool ${viewSide === 'fold' ? 'active' : ''}`}
            onClick={() => setViewSide('fold')}
          >
            Vouwweergave
          </button>
        </div>

        <button 
          className="btn-primary-action"
          onClick={onExport}
        >
          <Download size={16} />
          Exporteer / Print
        </button>
      </div>

      {/* Interactive Screen Preview */}
      <div className="card-wrapper">
        {(viewSide === 'front' || viewSide === 'fold') && renderFrontCard(false)}

        {viewSide === 'fold' && (
          <div style={{ textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.75rem', color: '#94a3b8', textAlign: 'center', margin: '1rem 0', borderTop: '2px dashed #cbd5e1', paddingTop: '0.5rem' }}>
            ✂️ {t.foldInstructions} ✂️
          </div>
        )}

        {(viewSide === 'back' || viewSide === 'fold') && renderBackCard(false)}
      </div>

      {/* Dedicated Export Sheet Container: ALWAYS renders BOTH Front + Back with Cut & Fold Guides */}
      <div id="printable-allergy-card-export" className="export-sheet-wrapper">
        <div className="export-cut-box">
          <div className="export-card-side">
            {renderFrontCard(true)}
          </div>

          <div className="export-fold-divider">
            <span>✂️ VOUWLIJN / FOLD HERE ✂️</span>
          </div>

          <div className="export-card-side">
            {renderBackCard(true)}
          </div>
        </div>
      </div>
    </div>
  );
}
