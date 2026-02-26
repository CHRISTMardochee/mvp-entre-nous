// Post Detail page
import { icons } from '../icons.js';
import { navigate } from '../router.js';
import { getState, getUser, getPostResponses, addResponse, markComforting, toggleSupport, toggleSolidarity, CATEGORIES, getCategoryBadgeClass, timeAgo } from '../state.js';
import { showToast } from '../app.js';

export function renderPostDetail(postId) {
    const s = getState();
    const post = s.posts.find(p => p.id === postId);
    if (!post) return `<div class="page-container"><div class="empty-state"><div class="empty-icon">🔍</div><h3>Post introuvable</h3></div></div>`;

    const user = getUser(post.userId);
    const responses = getPostResponses(postId);
    const catObj = CATEGORIES.find(c => c.id === post.category);
    const badgeClass = getCategoryBadgeClass(post.category);

    return `
    <div class="page-container post-detail-page">
      <div class="page-header" style="display:flex;align-items:center;gap:var(--space-md);">
        <button class="btn-icon" id="btn-back">${icons.arrowLeft}</button>
        <h2>Publication</h2>
      </div>

      <div class="post-full glass-card" style="padding:var(--space-xl);">
        <div class="post-header">
          <div class="post-avatar" style="background:var(--accent-gradient)">${user.avatar}</div>
          <div class="post-meta">
            <div class="post-author">${user.pseudo}</div>
            <div class="post-time">${timeAgo(post.createdAt)}</div>
          </div>
          <span class="badge ${badgeClass}">${catObj ? catObj.emoji + ' ' + catObj.label : ''}</span>
        </div>
        <div class="post-content">${post.content}</div>
        <div class="post-actions">
          <button class="post-action" data-action="support" data-id="${post.id}">❤️ Soutien <span>${post.supports}</span></button>
          <button class="post-action" data-action="solidarity" data-id="${post.id}">🤝 Solidaire <span>${post.solidarity}</span></button>
        </div>
      </div>

      <div class="responses-section">
        <h3>${icons.messageCircle} Réponses <span class="count">${responses.length}</span></h3>
        ${responses.map(r => {
        const ru = getUser(r.userId);
        return `
            <div class="response-card glass-card">
              <div class="post-header">
                <div class="post-avatar" style="background:var(--accent-gradient-2);width:32px;height:32px;font-size:14px;">${ru.avatar}</div>
                <div class="post-meta">
                  <div class="post-author" style="font-size:var(--font-xs);">${ru.pseudo}</div>
                  <div class="post-time">${timeAgo(r.createdAt)}</div>
                </div>
              </div>
              <div class="response-text">${r.content}</div>
              <div style="margin-top:var(--space-sm);">
                <button class="post-action" data-action="comfort" data-rid="${r.id}">💛 Réconfortant <span>${r.comforting}</span></button>
              </div>
            </div>
          `;
    }).join('')}
      </div>

      <div class="response-form">
        <div class="kindness-hint">💜 Rappel : chaque mot compte. Réponds avec authenticité et bienveillance.</div>
        <textarea id="response-text" placeholder="Écris ta réponse bienveillante..."></textarea>
        <button class="btn-primary" id="btn-reply" disabled>Répondre</button>
      </div>
    </div>
  `;
}

export function bindPostDetailEvents(postId) {
    document.getElementById('btn-back')?.addEventListener('click', () => navigate('/feed'));

    const textarea = document.getElementById('response-text');
    const btnReply = document.getElementById('btn-reply');

    textarea?.addEventListener('input', () => {
        btnReply.disabled = textarea.value.trim().length < 5;
    });

    btnReply?.addEventListener('click', () => {
        const text = textarea.value.trim();
        if (text.length < 5) return;
        addResponse(postId, text);
        showToast('Réponse publiée. Merci pour ta bienveillance ! 💜', 'success');
        navigate(`/post/${postId}`);
    });

    document.querySelector('.responses-section')?.addEventListener('click', e => {
        const btn = e.target.closest('[data-action="comfort"]');
        if (btn) {
            markComforting(btn.dataset.rid);
            btn.classList.add('active');
            btn.querySelector('span').textContent = parseInt(btn.querySelector('span').textContent) + 1;
        }
    });

    document.querySelector('.post-full')?.addEventListener('click', e => {
        const action = e.target.closest('[data-action]');
        if (!action) return;
        const { action: act, id } = action.dataset;
        if (act === 'support') { toggleSupport(id); action.classList.add('liked'); action.querySelector('span').textContent = parseInt(action.querySelector('span').textContent) + 1; }
        if (act === 'solidarity') { toggleSolidarity(id); action.classList.add('active'); action.querySelector('span').textContent = parseInt(action.querySelector('span').textContent) + 1; }
    });
}
