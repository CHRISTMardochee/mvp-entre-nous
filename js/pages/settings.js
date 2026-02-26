// Settings page
import { icons } from '../icons.js';
import { getState, setState, logout } from '../state.js';
import { navigate } from '../router.js';
import { showToast } from '../app.js';

export function renderSettings() {
    const s = getState();
    const settings = s.settings || {};

    return `
    <div class="page-container settings-page">
      <div class="page-header">
        <h2>${icons.settings} Paramètres</h2>
        <p>Gère ta confidentialité et tes préférences</p>
      </div>

      <div class="settings-section">
        <h3>🔒 Sécurité & Confidentialité</h3>
        <div class="security-indicators">
          <div class="security-card glass-card">
            <div class="security-icon">🔐</div>
            <h4>Chiffrement de bout en bout</h4>
            <p>Tous les messages sont chiffrés avec AES-256. Même nos serveurs ne peuvent pas lire tes données.</p>
          </div>
          <div class="security-card glass-card">
            <div class="security-icon">🛡️</div>
            <h4>Architecture Zero-Knowledge</h4>
            <p>Aucune donnée personnelle stockée. Ton pseudonyme n'est lié à aucune identité réelle.</p>
          </div>
          <div class="security-card glass-card">
            <div class="security-icon">🤖</div>
            <h4>Modération IA + Humaine</h4>
            <p>3 couches de protection : IA pré-publication, détection en temps réel, validation humaine.</p>
          </div>
          <div class="security-card glass-card">
            <div class="security-icon">🇪🇺</div>
            <h4>Conforme RGPD</h4>
            <p>Droit à l'oubli, portabilité des données, transparence totale sur les traitements.</p>
          </div>
        </div>
      </div>

      <div class="settings-section">
        <h3>🔔 Préférences</h3>
        <div class="setting-item">
          <div class="setting-info">
            <div class="setting-label">Notifications</div>
            <div class="setting-desc">Recevoir des notifications sur les réponses à tes posts</div>
          </div>
          <div class="toggle ${settings.notifications ? 'on' : ''}" id="toggle-notifs"></div>
        </div>
        <div class="setting-item">
          <div class="setting-info">
            <div class="setting-label">Mode sombre</div>
            <div class="setting-desc">Thème sombre pour un meilleur confort visuel</div>
          </div>
          <div class="toggle ${settings.darkMode !== false ? 'on' : ''}" id="toggle-dark"></div>
        </div>
      </div>

      <div class="settings-section">
        <h3>📦 Mes données (RGPD)</h3>
        <div class="setting-item">
          <div class="setting-info">
            <div class="setting-label">Exporter mes données</div>
            <div class="setting-desc">Télécharge une copie de toutes tes données au format JSON</div>
          </div>
          <button class="btn-secondary" id="btn-export">${icons.download} Exporter</button>
        </div>
        <div class="setting-item">
          <div class="setting-info">
            <div class="setting-label">Se déconnecter</div>
            <div class="setting-desc">Déconnecte ton compte anonyme de cet appareil</div>
          </div>
          <button class="btn-secondary" id="btn-logout">Déconnexion</button>
        </div>
      </div>

      <div class="danger-zone">
        <h3>⚠️ Zone dangereuse</h3>
        <div class="setting-item" style="background:rgba(248,113,113,0.05);border-color:rgba(248,113,113,0.15);">
          <div class="setting-info">
            <div class="setting-label" style="color:var(--danger);">Supprimer mon compte</div>
            <div class="setting-desc">Supprime définitivement ton compte et toutes tes données. Cette action est irréversible.</div>
          </div>
          <button class="btn-secondary" id="btn-delete" style="color:var(--danger);border-color:rgba(248,113,113,0.3);">${icons.trash} Supprimer</button>
        </div>
      </div>
    </div>
  `;
}

export function bindSettingsEvents() {
    document.getElementById('toggle-notifs')?.addEventListener('click', function () {
        this.classList.toggle('on');
        const s = getState();
        setState({ settings: { ...s.settings, notifications: this.classList.contains('on') } });
    });

    document.getElementById('toggle-dark')?.addEventListener('click', function () {
        this.classList.toggle('on');
        const s = getState();
        setState({ settings: { ...s.settings, darkMode: this.classList.contains('on') } });
    });

    document.getElementById('btn-export')?.addEventListener('click', () => {
        const s = getState();
        const data = { user: s.currentUser, posts: s.posts.filter(p => p.userId === s.currentUser.id), responses: s.responses.filter(r => r.userId === s.currentUser.id) };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = 'entre-nous-data.json'; a.click();
        URL.revokeObjectURL(url);
        showToast('Données exportées avec succès ! 📦', 'success');
    });

    document.getElementById('btn-logout')?.addEventListener('click', () => {
        logout();
        showToast('Déconnecté. À bientôt ! 👋', 'success');
        navigate('/');
    });

    document.getElementById('btn-delete')?.addEventListener('click', () => {
        if (confirm('Es-tu sûr·e de vouloir supprimer définitivement ton compte ? Cette action est irréversible.')) {
            localStorage.removeItem('entreNous_state');
            location.reload();
        }
    });
}
