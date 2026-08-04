import React, { useState } from 'react';
import { Plus, X, AlertTriangle, Droplet, Cookie, Soup, Sparkles, Ban, PhoneCall, FileText } from 'lucide-react';

export default function CustomItemAdder({ 
  customTags, 
  setCustomTags, 
  customNote, 
  setCustomNote,
  emergencyInfo,
  setEmergencyInfo,
  kitchenTip,
  setKitchenTip
}) {
  const [newItemText, setNewItemText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('danger');

  const handleAddTag = (e) => {
    e.preventDefault();
    if (!newItemText.trim()) return;
    
    setCustomTags([
      ...customTags,
      { id: Date.now(), text: newItemText.trim(), type: selectedCategory }
    ]);
    setNewItemText('');
  };

  const handleRemoveTag = (id) => {
    setCustomTags(customTags.filter(tag => tag.id !== id));
  };

  return (
    <div className="panel-card">
      <div className="step-header">
        <div className="step-number" style={{ background: '#2563eb' }}>3</div>
        <div>
          <h3 className="step-title">Extra Opties & Aanpassingen</h3>
        </div>
      </div>
      <p className="step-description">
        Voeg hier extra ingrediënten, noodnummers of speciale instructies toe aan jouw kaart.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {/* Custom Ingredient Input */}
        <form onSubmit={handleAddTag} className="form-group">
          <label className="form-label">Extra Verboden Ingrediënt / Product Toevoegen</label>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input
              type="text"
              className="form-input"
              placeholder="bijv. Ananas, MSG, Pinda-olie, Kruisbesmetting..."
              value={newItemText}
              onChange={(e) => setNewItemText(e.target.value)}
            />
            <button 
              type="submit" 
              className="btn-tool" 
              style={{ background: '#2563eb', color: '#fff', border: 'none', padding: '0 1.25rem', whiteSpace: 'nowrap' }}
            >
              <Plus size={16} /> Toevoegen
            </button>
          </div>
        </form>

        {/* Added custom tags list */}
        {customTags.length > 0 && (
          <div>
            <label className="form-label" style={{ fontSize: '0.8rem', color: '#64748b' }}>Toegevoegde extra ingrediënten:</label>
            <div className="custom-tags-container">
              {customTags.map((tag) => (
                <span key={tag.id} className="custom-tag-chip danger">
                  <AlertTriangle size={12} />
                  {tag.text}
                  <button 
                    type="button" 
                    className="remove-tag-btn"
                    onClick={() => handleRemoveTag(tag.id)}
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Emergency Info Input */}
        <div className="form-group">
          <label className="form-label">
            <PhoneCall size={14} style={{ verticalAlign: 'middle', marginRight: '4px', color: '#2563eb' }} />
            Noodcontact & Medische Info (Optioneel)
          </label>
          <input
            type="text"
            className="form-input"
            placeholder="bijv. Noodnummer: +31 6 12345678 | EpiPen in tas"
            value={emergencyInfo}
            onChange={(e) => setEmergencyInfo(e.target.value)}
          />
        </div>

        {/* Custom Kitchen Tip Input */}
        <div className="form-group">
          <label className="form-label">
            <AlertTriangle size={14} style={{ verticalAlign: 'middle', marginRight: '4px', color: '#dc2626' }} />
            Aangepaste Keuken- & Serverinstructie (Optioneel)
          </label>
          <input
            type="text"
            className="form-input"
            placeholder="bijv. Altijd schone pan gebruiken & handschoenen wisselen."
            value={kitchenTip}
            onChange={(e) => setKitchenTip(e.target.value)}
          />
        </div>

        {/* Personal Note Input */}
        <div className="form-group">
          <label className="form-label">
            <FileText size={14} style={{ verticalAlign: 'middle', marginRight: '4px', color: '#64748b' }} />
            Persoonlijke Opmerking op Achterkant (Optioneel)
          </label>
          <textarea
            className="form-textarea"
            rows={2}
            placeholder="bijv. Bedankt voor uw hulp bij het bereiden van mijn veilige maaltijd!"
            value={customNote}
            onChange={(e) => setCustomNote(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
