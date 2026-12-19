import React from 'react';

function Toggle({ value, onChange }) {
  return (
    <div className={`toggle-switch ${value ? 'on' : ''}`} onClick={() => onChange(!value)}>
      <div className="toggle-knob" />
    </div>
  );
}

export default function SettingsScreen({ settings, onChange, theme, toggleTheme, playerName, onChangeName, onBack }) {
  return (
    <div className="settings-screen page-enter">
      <div style={{ width: '100%', maxWidth: 600 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <button className="btn btn-secondary btn-sm" onClick={onBack}>← Back</button>
          <h2 className="section-title" style={{ marginBottom: 0 }}>⚙️ Settings</h2>
        </div>

        <div className="settings-group">
          <div className="settings-group-title">Profile</div>

          <div className="settings-row">
            <div>
              <div className="settings-row-label">👤 Player Name</div>
              <div className="settings-row-desc">{playerName || 'Not set'}</div>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={onChangeName}>Change</button>
          </div>
        </div>

        <div className="settings-group">
          <div className="settings-group-title">Appearance</div>

          <div className="settings-row">
            <div>
              <div className="settings-row-label">{theme === 'dark' ? '🌙' : '☀️'} Theme</div>
              <div className="settings-row-desc">{theme === 'dark' ? 'Dark neon mode' : 'Light professional mode'}</div>
            </div>
            <Toggle value={theme === 'light'} onChange={toggleTheme} />
          </div>
        </div>

        <div className="settings-group">
          <div className="settings-group-title">Gameplay</div>

          <div className="settings-row">
            <div>
              <div className="settings-row-label">🔊 Sound Effects</div>
              <div className="settings-row-desc">Play sounds on moves and wins</div>
            </div>
            <Toggle value={settings.sound} onChange={v => onChange({ ...settings, sound: v })} />
          </div>

          <div className="settings-row">
            <div>
              <div className="settings-row-label">📳 Vibration</div>
              <div className="settings-row-desc">Haptic feedback on mobile</div>
            </div>
            <Toggle value={settings.vibration} onChange={v => onChange({ ...settings, vibration: v })} />
          </div>

          <div className="settings-row">
            <div>
              <div className="settings-row-label">✨ Animations</div>
              <div className="settings-row-desc">Cell pop and glow effects</div>
            </div>
            <Toggle value={settings.animations} onChange={v => onChange({ ...settings, animations: v })} />
          </div>

          <div className="settings-row">
            <div>
              <div className="settings-row-label">🎊 Confetti</div>
              <div className="settings-row-desc">Celebrate wins with confetti</div>
            </div>
            <Toggle value={settings.confetti} onChange={v => onChange({ ...settings, confetti: v })} />
          </div>
        </div>

        <div className="settings-group">
          <div className="settings-group-title">About</div>
          <div className="settings-row">
            <div>
              <div className="settings-row-label">🎮 Tic Tac Toe Ultimate</div>
              <div className="settings-row-desc">Version 1.0.0 — Think. Play. Win.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
