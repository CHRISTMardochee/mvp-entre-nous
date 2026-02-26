// Profile page
import { icons } from '../icons.js';
import { getState, getUser } from '../state.js';

const BADGES_DEF = [
    { name: 'Oreille attentive', icon: '👂', desc: '10+ réponses publiées', threshold: 10, field: 'responsesCount' },
    { name: 'Pilier bienveillant', icon: '🏛️', desc: 'Score de bienveillance > 80', threshold: 80, field: 'kindnessScore' },
    { name: "Étoile d'empathie", icon: '⭐', desc: '20+ réponses publiées', threshold: 20, field: 'responsesCount' },
    { name: 'Voix courageuse', icon: '🦁', desc: '5+ posts publiés', threshold: 5, field: 'postsCount' },
    { name: 'Phare dans la nuit', icon: '🔦', desc: 'Score de bienveillance > 90', threshold: 90, field: 'kindnessScore' },
    { name: 'Âme bienveillante', icon: '💜', desc: 'Score > 95 et 25+ réponses', threshold: 95, field: 'kindnessScore' },
];

export function renderProfile() {
    const s = getState();
    const user = s.currentUser;
    if (!user) return '';
    const score = user.kindnessScore || 50;
    const circumference = 2 * Math.PI * 70; // r=70
    const offset = circumference - (score / 100) * circumference;

    return `
    <div class="page-container profile-page">
      <div class="profile-header glass-card">
        <div class="profile-avatar">${user.avatar}</div>
        <div class="profile-name">${user.pseudo}</div>
        <div class="profile-joined">Membre depuis ${user.joinedAt}</div>

        <div class="kindness-ring">
          <svg viewBox="0 0 160 160">
            <defs>
              <linearGradient id="kindnessGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#7c5cfc"/>
                <stop offset="50%" stop-color="#c084fc"/>
                <stop offset="100%" stop-color="#f472b6"/>
              </linearGradient>
            </defs>
            <circle class="ring-bg" cx="80" cy="80" r="70"/>
            <circle class="ring-fill" cx="80" cy="80" r="70"
              stroke-dasharray="${circumference}"
              stroke-dashoffset="${offset}"/>
          </svg>
          <div class="ring-label">
            <span class="ring-score text-gradient">${score}</span>
            <span class="ring-text">Bienveillance</span>
          </div>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-card glass-card">
          <div class="stat-value text-gradient">${user.postsCount || 0}</div>
          <div class="stat-label">Posts publiés</div>
        </div>
        <div class="stat-card glass-card">
          <div class="stat-value text-gradient">${user.responsesCount || 0}</div>
          <div class="stat-label">Réponses</div>
        </div>
        <div class="stat-card glass-card">
          <div class="stat-value text-gradient">${score}%</div>
          <div class="stat-label">Score</div>
        </div>
      </div>

      <div class="badges-section">
        <h3>🏅 Badges</h3>
        <div class="badges-grid">
          ${BADGES_DEF.map(b => {
        const val = user[b.field] || 0;
        const unlocked = val >= b.threshold;
        return `
              <div class="badge-card glass-card ${unlocked ? '' : 'locked'}">
                <div class="badge-icon">${b.icon}</div>
                <div class="badge-name">${b.name}</div>
                <div class="badge-desc">${b.desc}</div>
              </div>
            `;
    }).join('')}
        </div>
      </div>
    </div>
  `;
}

export function bindProfileEvents() { /* No interactive events needed */ }
