// Moderation page
import { icons } from '../icons.js';
import { getState, moderateReport, timeAgo } from '../state.js';
import { showToast } from '../app.js';

export function renderModeration() {
    const s = getState();
    const reports = s.reports;

    return `
    <div class="page-container moderation-page">
      <div class="page-header">
        <h2>${icons.shield} Modération</h2>
        <p>Contenu signalé en attente de révision — IA + validation humaine</p>
      </div>

      ${reports.length === 0 ? `
        <div class="empty-state">
          <div class="empty-icon">✅</div>
          <h3>Aucun signalement en attente</h3>
          <p>La communauté est en paix</p>
        </div>
      ` : reports.map(r => `
        <div class="moderation-card glass-card" data-report-id="${r.id}">
          <div class="mod-header">
            <span class="badge ${r.status === 'pending' ? 'badge-amber' : r.status === 'approved' ? 'badge-green' : 'badge-red'}">
              ${r.status === 'pending' ? '⏳ En attente' : r.status === 'approved' ? '✅ Approuvé' : r.status === 'removed' ? '🗑️ Supprimé' : '⚠️ Averti'}
            </span>
            <div class="mod-ai-score">
              🤖 Confiance IA :
              <span class="badge ${parseFloat(r.aiScore) > 0.7 ? 'badge-red' : parseFloat(r.aiScore) > 0.5 ? 'badge-amber' : 'badge-green'}">${(r.aiScore * 100).toFixed(0)}%</span>
            </div>
          </div>
          <div class="mod-content">"${r.post.content}"</div>
          <div class="mod-reason">Motif : <strong>${formatReason(r.reason)}</strong> — Signalé ${timeAgo(r.reportedAt)}</div>
          ${r.status === 'pending' ? `
            <div class="mod-actions">
              <button class="mod-btn mod-btn-approve" data-mod="approved" data-rid="${r.id}">✅ Approuver</button>
              <button class="mod-btn mod-btn-remove" data-mod="removed" data-rid="${r.id}">🗑️ Supprimer</button>
              <button class="mod-btn mod-btn-warn" data-mod="warned" data-rid="${r.id}">⚠️ Avertir</button>
            </div>
          ` : ''}
        </div>
      `).join('')}
    </div>
  `;
}

function formatReason(r) {
    const map = { harcelement: 'Harcèlement', contenu_haineux: 'Contenu haineux', spam: 'Spam', mise_en_danger: 'Mise en danger' };
    return map[r] || r;
}

export function bindModerationEvents() {
    document.querySelector('.moderation-page')?.addEventListener('click', e => {
        const btn = e.target.closest('[data-mod]');
        if (!btn) return;
        moderateReport(btn.dataset.rid, btn.dataset.mod);
        showToast('Action de modération appliquée ✓', 'success');
        import('../router.js').then(m => m.navigate('/moderation'));
    });
}
