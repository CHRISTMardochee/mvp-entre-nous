// Landing / Onboarding page
import { icons } from '../icons.js';
import { navigate } from '../router.js';
import { getState, createAccount, login, generatePseudo } from '../state.js';
import { showToast } from '../app.js';

export function renderLanding() {
    const s = getState();
    if (s.currentUser) { navigate('/feed'); return ''; }

    return `
    <div class="landing-page">
      <div class="landing-content">
        <div class="landing-logo">🤝</div>
        <h1><span class="text-gradient">Entre Nous</span></h1>
        <p class="subtitle">
          Un espace sûr où tu peux parler librement de tes difficultés, 
          sans jugement, sans filtre, en toute <strong>anonymité</strong>.<br>
          Ici, on s'écoute vraiment.
        </p>
        <div class="landing-features">
          <div class="landing-feature">
            <div class="feature-icon">🎭</div>
            <h3>Anonymat réel</h3>
            <p>Aucun email, aucun nom. Juste un pseudo aléatoire et toi.</p>
          </div>
          <div class="landing-feature">
            <div class="feature-icon">🔒</div>
            <h3>Sécurité forte</h3>
            <p>Chiffrement, RGPD, modération IA + humaine multi-couches.</p>
          </div>
          <div class="landing-feature">
            <div class="feature-icon">💜</div>
            <h3>Bienveillance</h3>
            <p>Algorithme qui met en avant les personnes les plus bienveillantes.</p>
          </div>
        </div>
        <div class="landing-actions">
          <button class="btn-primary" id="btn-join">🎭 Rejoindre anonymement</button>
          <button class="btn-secondary" id="btn-login">Se connecter</button>
        </div>
      </div>
    </div>
  `;
}

export function bindLandingEvents() {
    const btnJoin = document.getElementById('btn-join');
    const btnLogin = document.getElementById('btn-login');
    if (btnJoin) btnJoin.addEventListener('click', () => showSignupModal());
    if (btnLogin) btnLogin.addEventListener('click', () => showLoginModal());
}

function showSignupModal() {
    const suggestedPseudo = generatePseudo();
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
    <div class="modal">
      <button class="modal-close">${icons.x}</button>
      <h2>Rejoins-nous 🎭</h2>
      <p>Crée ton compte anonyme en 30 secondes. Aucune donnée personnelle requise.</p>
      <div class="privacy-badge">
        ${icons.lock}
        <span>Aucun email, aucun numéro, aucun nom réel. Ton anonymat est garanti.</span>
      </div>
      <form class="auth-form" id="signup-form">
        <div class="form-group">
          <label>Ton pseudonyme anonyme</label>
          <input type="text" id="signup-pseudo" value="${suggestedPseudo}" placeholder="Ex: DouxRenard42">
          <p class="form-hint">Tu peux garder celui proposé ou en choisir un autre</p>
        </div>
        <div class="form-group">
          <label>Mot de passe</label>
          <input type="password" id="signup-password" placeholder="Choisis un mot de passe" minlength="4">
        </div>
        <button type="submit" class="btn-primary">Créer mon compte anonyme</button>
      </form>
      <div class="auth-switch">
        Déjà membre ? <a id="switch-to-login">Se connecter</a>
      </div>
    </div>
  `;
    document.body.appendChild(overlay);

    overlay.querySelector('.modal-close').addEventListener('click', () => overlay.remove());
    overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
    overlay.querySelector('#switch-to-login').addEventListener('click', () => { overlay.remove(); showLoginModal(); });

    overlay.querySelector('#signup-form').addEventListener('submit', e => {
        e.preventDefault();
        const pseudo = document.getElementById('signup-pseudo').value.trim();
        const password = document.getElementById('signup-password').value;
        if (!pseudo || !password || password.length < 4) {
            showToast('Remplis tous les champs (mot de passe ≥ 4 caractères)', 'error');
            return;
        }
        createAccount(pseudo, password);
        overlay.remove();
        showToast('Bienvenue dans notre communauté bienveillante ! 💜', 'success');
        navigate('/feed');
    });
}

function showLoginModal() {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
    <div class="modal">
      <button class="modal-close">${icons.x}</button>
      <h2>Bon retour 👋</h2>
      <p>Connecte-toi avec ton pseudonyme anonyme.</p>
      <form class="auth-form" id="login-form">
        <div class="form-group">
          <label>Pseudonyme</label>
          <input type="text" id="login-pseudo" placeholder="Ton pseudonyme" value="DouxRenard42">
        </div>
        <div class="form-group">
          <label>Mot de passe</label>
          <input type="password" id="login-password" placeholder="Ton mot de passe" value="demo">
        </div>
        <button type="submit" class="btn-primary">Se connecter</button>
      </form>
      <div class="auth-switch">
        Pas encore membre ? <a id="switch-to-signup">Rejoindre anonymement</a>
      </div>
    </div>
  `;
    document.body.appendChild(overlay);

    overlay.querySelector('.modal-close').addEventListener('click', () => overlay.remove());
    overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
    overlay.querySelector('#switch-to-signup').addEventListener('click', () => { overlay.remove(); showSignupModal(); });

    overlay.querySelector('#login-form').addEventListener('submit', e => {
        e.preventDefault();
        const pseudo = document.getElementById('login-pseudo').value.trim();
        const password = document.getElementById('login-password').value;
        const user = login(pseudo, password);
        if (user) {
            overlay.remove();
            showToast(`Bon retour, ${user.pseudo} ! 👋`, 'success');
            navigate('/feed');
        } else {
            showToast('Pseudonyme ou mot de passe incorrect', 'error');
        }
    });
}
