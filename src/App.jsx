import React, { useState } from 'react';
import Header from './components/Header';
import ControlPanel from './components/ControlPanel';
import CardPreview from './components/CardPreview';
import ExportModal from './components/ExportModal';

export default function App() {
  const [targetLang, setTargetLang] = useState('nl');
  const [userName, setUserName] = useState('');
  const [selectedAllergens, setSelectedAllergens] = useState(['peanut']);
  const [isSevere, setIsSevere] = useState(true);

  // Specific Nut Selections (Walnoten, Paranoten, Pistachenoten, Amandelen, Hazelnoten, Cashewnoten, Pecannoten, Macadamianoten, Queenslandnoten)
  const [selectedNuts, setSelectedNuts] = useState([
    'walnut', 'brazil_nut', 'pistachio', 'almond', 'hazelnut', 'cashew', 'pecan', 'macadamia', 'queensland'
  ]);

  // Kitchen rules selection (from image: Cleaned surfaces, Keep separate, Separate oil, Clean blender, Avoid toasters)
  const [selectedKitchenRules, setSelectedKitchenRules] = useState([
    'clean_surfaces', 'keep_separate', 'separate_oil', 'clean_blender', 'avoid_toasters'
  ]);
  
  // Enhanced custom additions
  const [customTags, setCustomTags] = useState([]);
  const [customNote, setCustomNote] = useState('');
  const [emergencyInfo, setEmergencyInfo] = useState('');
  const [kitchenTip, setKitchenTip] = useState('');
  
  // Export modal state
  const [isExportOpen, setIsExportOpen] = useState(false);

  return (
    <div className="app-container">
      <Header onExport={() => setIsExportOpen(true)} />

      <main className="main-content">
        <section className="hero-section">
          <div className="hero-pill">
            🛡️ TrustBite Card Generator
          </div>
          <h1 className="hero-title">
            Jouw allergiekaart, in elke taal.
          </h1>
          <p className="hero-subtitle">
            Kies je allergenen, specifieke noten & keukenregels en download je printbare kaart direct als PDF of PNG — zodat restaurantpersoneel wereldwijd je direct begrijpt.
          </p>
        </section>

        <div className="builder-grid">
          <ControlPanel
            targetLang={targetLang}
            setTargetLang={setTargetLang}
            userName={userName}
            setUserName={setUserName}
            selectedAllergens={selectedAllergens}
            setSelectedAllergens={setSelectedAllergens}
            selectedNuts={selectedNuts}
            setSelectedNuts={setSelectedNuts}
            selectedKitchenRules={selectedKitchenRules}
            setSelectedKitchenRules={setSelectedKitchenRules}
            isSevere={isSevere}
            setIsSevere={setIsSevere}
            customTags={customTags}
            setCustomTags={setCustomTags}
            customNote={customNote}
            setCustomNote={setCustomNote}
            emergencyInfo={emergencyInfo}
            setEmergencyInfo={setEmergencyInfo}
            kitchenTip={kitchenTip}
            setKitchenTip={setKitchenTip}
          />

          <CardPreview
            targetLang={targetLang}
            userName={userName}
            selectedAllergens={selectedAllergens}
            selectedNuts={selectedNuts}
            selectedKitchenRules={selectedKitchenRules}
            isSevere={isSevere}
            customTags={customTags}
            customNote={customNote}
            emergencyInfo={emergencyInfo}
            kitchenTip={kitchenTip}
            onExport={() => setIsExportOpen(true)}
          />
        </div>
      </main>

      <footer style={{
        background: '#ffffff',
        borderTop: '1px solid #e2e8f0',
        padding: '2rem 1.5rem',
        marginTop: '3rem',
        textAlign: 'center',
        color: '#64748b',
        fontSize: '0.875rem'
      }} className="site-footer">
        <p>
          © {new Date().getFullYear()} TrustBite Replica & Custom Card Builder — Print-ready PDF & PNG downloads in 24 languages.
        </p>
      </footer>

      <ExportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        targetLang={targetLang}
      />
    </div>
  );
}
