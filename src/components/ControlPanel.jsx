import React from 'react';
import { LANGUAGES } from '../data/languages';
import { ALLERGENS, TREE_NUTS_LIST } from '../data/allergens';
import { KITCHEN_RULES } from '../data/kitchenRules';
import CustomItemAdder from './CustomItemAdder';
import { AlertCircle, Check, Sparkles, Ban, Droplet, Wind, Cookie } from 'lucide-react';

export default function ControlPanel({
  targetLang,
  setTargetLang,
  userName,
  setUserName,
  selectedAllergens,
  setSelectedAllergens,
  selectedNuts,
  setSelectedNuts,
  selectedKitchenRules,
  setSelectedKitchenRules,
  isSevere,
  setIsSevere,
  customTags,
  setCustomTags,
  customNote,
  setCustomNote,
  emergencyInfo,
  setEmergencyInfo,
  kitchenTip,
  setKitchenTip
}) {
  const toggleAllergen = (id) => {
    if (selectedAllergens.includes(id)) {
      if (selectedAllergens.length === 1) return; // Keep at least one selected
      setSelectedAllergens(selectedAllergens.filter(item => item !== id));
    } else {
      if (selectedAllergens.length >= 3) {
        alert("Tip: Maximaal 2 tot 3 allergenen per kaart houdt de kaart optimaal leesbaar in het restaurant!");
      }
      setSelectedAllergens([...selectedAllergens, id]);
    }
  };

  const toggleNut = (nutId) => {
    if (selectedNuts.includes(nutId)) {
      if (selectedNuts.length === 1) return; // Keep at least 1 nut selected if nuts active
      setSelectedNuts(selectedNuts.filter(id => id !== nutId));
    } else {
      setSelectedNuts([...selectedNuts, nutId]);
    }
  };

  const toggleAllNuts = () => {
    if (selectedNuts.length === TREE_NUTS_LIST.length) {
      setSelectedNuts(['walnut']);
    } else {
      setSelectedNuts(TREE_NUTS_LIST.map(n => n.id));
    }
  };

  const toggleKitchenRule = (ruleId) => {
    if (selectedKitchenRules.includes(ruleId)) {
      setSelectedKitchenRules(selectedKitchenRules.filter(id => id !== ruleId));
    } else {
      setSelectedKitchenRules([...selectedKitchenRules, ruleId]);
    }
  };

  const renderRuleIcon = (iconName) => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles size={16} color="#3b82f6" />;
      case 'Ban': return <Ban size={16} color="#f97316" />;
      case 'Droplet': return <Droplet size={16} color="#eab308" />;
      case 'Wind': return <Wind size={16} color="#06b6d4" />;
      case 'Cookie': return <Cookie size={16} color="#d97706" />;
      default: return <Sparkles size={16} />;
    }
  };

  const isNutAllergenSelected = selectedAllergens.includes('treenut');

  return (
    <div className="control-panel">
      {/* Step 1: Jouw gegevens */}
      <div className="panel-card">
        <div className="step-header">
          <div className="step-number">1</div>
          <h3 className="step-title">Jouw gegevens & Taal</h3>
        </div>

        <div className="form-grid-2">
          <div className="form-group">
            <label className="form-label">Taal van de kaart (voor op reis)</label>
            <select
              className="form-select"
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value)}
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.flag} {lang.name} ({lang.title})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Naam (optioneel)</label>
            <input
              type="text"
              className="form-input"
              placeholder="bijv. Anna"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Step 2: Allergenen */}
      <div className="panel-card">
        <div className="step-header">
          <div className="step-number">2</div>
          <h3 className="step-title">Allergenen</h3>
        </div>
        <p className="step-description">
          Welke allergenen moeten op de kaart vermeden worden?
        </p>

        <div className="allergen-grid">
          {ALLERGENS.map((allergen) => {
            const isSelected = selectedAllergens.includes(allergen.id);
            const displayName = allergen.name[targetLang] || allergen.name['nl'] || allergen.name['en'];
            return (
              <button
                key={allergen.id}
                type="button"
                className={`allergen-btn ${isSelected ? 'active' : ''}`}
                onClick={() => toggleAllergen(allergen.id)}
              >
                <div className="allergen-icon-box">
                  {isSelected ? <Check size={14} /> : <span style={{ fontSize: '0.8rem' }}>•</span>}
                </div>
                <span>{displayName}</span>
              </button>
            );
          })}
        </div>

        {/* Specific Nuts Selector (Walnoten, Paranoten, Pistachenoten, Amandelen, Hazelnoten, Cashewnoten, Pecannoten, Macadamianoten, Queenslandnoten) */}
        {isNutAllergenSelected && (
          <div style={{
            marginTop: '1.25rem',
            padding: '1rem',
            background: '#f8fafc',
            border: '1.5px solid #e2e8f0',
            borderRadius: '12px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <strong style={{ fontSize: '0.9rem', color: '#1e293b' }}>
                🥜 Selecteer specifieke noten (9 soorteisen):
              </strong>
              <button
                type="button"
                onClick={toggleAllNuts}
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: '#2563eb',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                {selectedNuts.length === TREE_NUTS_LIST.length ? 'Deselecteer alles' : 'Selecteer alle 9 noten'}
              </button>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
              gap: '0.5rem'
            }}>
              {TREE_NUTS_LIST.map((nut) => {
                const isNutSelected = selectedNuts.includes(nut.id);
                const nutName = nut.name[targetLang] || nut.name['nl'] || nut.name['en'];
                return (
                  <button
                    key={nut.id}
                    type="button"
                    onClick={() => toggleNut(nut.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      padding: '0.4rem 0.6rem',
                      borderRadius: '8px',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      border: isNutSelected ? '1.5px solid #0284c7' : '1px solid #cbd5e1',
                      background: isNutSelected ? '#f0f9ff' : '#ffffff',
                      color: isNutSelected ? '#0369a1' : '#475569',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <div style={{
                      width: '14px',
                      height: '14px',
                      borderRadius: '4px',
                      background: isNutSelected ? '#0284c7' : '#e2e8f0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#ffffff',
                      fontSize: '10px'
                    }}>
                      {isNutSelected && '✓'}
                    </div>
                    <span>{nutName}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Severity Toggle */}
        <div 
          className="severity-box"
          onClick={() => setIsSevere(!isSevere)}
          style={{ marginTop: '1.25rem' }}
        >
          <div className="severity-label">
            <AlertCircle size={18} />
            <span>Levensbedreigend (anafilaxie risico)</span>
          </div>
          <input
            type="checkbox"
            checked={isSevere}
            onChange={(e) => setIsSevere(e.target.checked)}
            style={{ width: '1.2rem', height: '1.2rem', accentColor: '#dc2626', cursor: 'pointer' }}
          />
        </div>
      </div>

      {/* Step 3: Keukenregels & Veiligheidsregels (From Image) */}
      <div className="panel-card">
        <div className="step-header">
          <div className="step-number">3</div>
          <h3 className="step-title">Keukenregels & Kruisbesmetting</h3>
        </div>
        <p className="step-description">
          Selecteer de essentiële keukenregels voor veilige bereiding (zoals op het bord):
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
          gap: '0.6rem',
          marginTop: '0.75rem'
        }}>
          {KITCHEN_RULES.map((rule) => {
            const isRuleSelected = selectedKitchenRules.includes(rule.id);
            const ruleTitle = rule.title[targetLang] || rule.title['nl'] || rule.title['en'];
            return (
              <button
                key={rule.id}
                type="button"
                onClick={() => toggleKitchenRule(rule.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.6rem 0.75rem',
                  borderRadius: '10px',
                  border: isRuleSelected ? '2px solid #2563eb' : '1px solid #e2e8f0',
                  background: isRuleSelected ? '#eff6ff' : '#ffffff',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.15s ease'
                }}
              >
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: isRuleSelected ? '#dbeafe' : '#f1f5f9',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  {renderRuleIcon(rule.icon)}
                </div>
                <span style={{
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  color: isRuleSelected ? '#1e40af' : '#475569',
                  lineHeight: 1.25
                }}>
                  {ruleTitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 4: Custom Additions */}
      <CustomItemAdder
        customTags={customTags}
        setCustomTags={setCustomTags}
        customNote={customNote}
        setCustomNote={setCustomNote}
        emergencyInfo={emergencyInfo}
        setEmergencyInfo={setEmergencyInfo}
        kitchenTip={kitchenTip}
        setKitchenTip={setKitchenTip}
      />
    </div>
  );
}
