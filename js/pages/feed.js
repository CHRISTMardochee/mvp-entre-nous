// Feed page
import { icons } from '../icons.js';
import { navigate } from '../router.js';
import { getState, getUser, toggleSupport, toggleSolidarity, CATEGORIES, getCategoryBadgeClass, timeAgo } from '../state.js';

export function renderFeed() {
    const s = getState();
    const cat = s._filterCat || 'all';
    const sort = s._sortMode || 'recent';
    let posts = [...s.posts];

    if (cat !== 'all') posts = posts.filter(p => p.category === cat);
    if (sort === 'kindness') {
        posts.sort((a, b) => {
            const ua = getUser(a.userId), ub = getUser(b.userId);
            return (ub.kindnessScore || 0) - (ua.kindnessScore || 0);
        });
    } else {
        posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return `
    <div class="page-container feed-page">
      <div class="page-header">
        <h2>Fil bienveillant ✨</h2>
        <p>Un espace sûr pour partager et écouter</p>
      </div>
      <div class="feed-filters" id="feed-filters">
        ${CATEGORIES.map(c => `
          <button class="filter-chip ${c.id === cat ? 'active' : ''}" data-cat="${c.id}">
            ${c.emoji} ${c.label}
          </button>
        `).join('')}
      </div>
      <div class="feed-sort" id="feed-sort">
        <span>Trier :</span>
        <button class="sort-btn ${sort === 'recent' ? 'active' : ''}" data-sort="recent">${icons.clock} Récent</button>
        <button class="sort-btn ${sort === 'kindness' ? 'active' : ''}" data-sort="kindness">${icons.sparkles} Bienveillance</button>
      </div>
      <div class="posts-list">
        ${posts.length ? posts.map(p => renderPostCard(p)).join('') : `
          <div class="empty-state">
            <div class="empty-icon">📝</div>
            <h3>Aucun post dans cette catégorie</h3>
            <p>Sois le premier à partager</p>
          </div>
        `}
      </div>
      <button class="fab" id="fab-create" title="Créer un post">${icons.plus}</button>
    </div>
  `;
}

function renderPostCard(post) {
    const user = getUser(post.userId);
    const catObj = CATEGORIES.find(c => c.id === post.category);
    const badgeClass = getCategoryBadgeClass(post.category);
    return `
    <div class="post-card glass-card" data-post-id="${post.id}">
      <div class="post-header">
        <div class="post-avatar" style="background:var(--accent-gradient)">${user.avatar}</div>
        <div class="post-meta">
          <div class="post-author">${user.pseudo}</div>
          <div class="post-time">${timeAgo(post.createdAt)}</div>
        </div>
        <span class="badge ${badgeClass} post-category">${catObj ? catObj.emoji + ' ' + catObj.label : post.category}</span>
      </div>
      <div class="post-content">${post.content}</div>
      <div class="post-actions">
        <button class="post-action" data-action="support" data-id="${post.id}">❤️ Soutien <span>${post.supports}</span></button>
        <button class="post-action" data-action="solidarity" data-id="${post.id}">🤝 Solidaire <span>${post.solidarity}</span></button>
        <button class="post-action" data-action="comment" data-id="${post.id}">${icons.messageCircle} ${post.responseIds.length}</button>
        <div class="post-action-spacer"></div>
        <button class="post-action" data-action="report" data-id="${post.id}">${icons.flag}</button>
      </div>
    </div>
  `;
}

export function bindFeedEvents() {
    document.getElementById('feed-filters')?.addEventListener('click', e => {
        const chip = e.target.closest('.filter-chip');
        if (!chip) return;
        const s = getState();
        s._filterCat = chip.dataset.cat;
        navigate('/feed');
    });

    document.getElementById('feed-sort')?.addEventListener('click', e => {
        const btn = e.target.closest('.sort-btn');
        if (!btn) return;
        const s = getState();
        s._sortMode = btn.dataset.sort;
        navigate('/feed');
    });

    document.getElementById('fab-create')?.addEventListener('click', () => navigate('/create'));

    document.querySelector('.posts-list')?.addEventListener('click', e => {
        const action = e.target.closest('[data-action]');
        if (action) {
            e.stopPropagation();
            const { action: act, id } = action.dataset;
            if (act === 'support') { toggleSupport(id); action.classList.add('liked'); action.querySelector('span').textContent = parseInt(action.querySelector('span').textContent) + 1; }
            else if (act === 'solidarity') { toggleSolidarity(id); action.classList.add('active'); action.querySelector('span').textContent = parseInt(action.querySelector('span').textContent) + 1; }
            else if (act === 'comment') { navigate(`/post/${id}`); }
            else if (act === 'report') { showReportModal(id); }
            return;
        }
        const card = e.target.closest('.post-card');
        if (card) navigate(`/post/${card.dataset.postId}`);
    });
}

function showReportModal(postId) {
    const { reportPost } = require_reportPost();
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
    <div class="modal">
      <button class="modal-close">${icons.x}</button>
      <h2>Signaler ce contenu</h2>
      <p>Aide-nous à garder cet espace sûr. Notre IA et nos modérateurs examineront ce signalement.</p>
      <div class="report-options" id="report-options">
        <button class="report-option" data-reason="harcelement">⚠️ Harcèlement</button>
        <button class="report-option" data-reason="contenu_haineux">🚫 Contenu haineux</button>
        <button class="report-option" data-reason="spam">📢 Spam</button>
        <button class="report-option" data-reason="mise_en_danger">🆘 Mise en danger</button>
      </div>
      <button class="btn-primary" id="submit-report" disabled>Envoyer le signalement</button>
    </div>
  `;
    document.body.appendChild(overlay);
    overlay.querySelector('.modal-close').addEventListener('click', () => overlay.remove());
    overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });

    let selectedReason = null;
    overlay.querySelector('#report-options').addEventListener('click', e => {
        const opt = e.target.closest('.report-option');
        if (!opt) return;
        overlay.querySelectorAll('.report-option').forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        selectedReason = opt.dataset.reason;
        overlay.querySelector('#submit-report').disabled = false;
    });

    overlay.querySelector('#submit-report').addEventListener('click', () => {
        if (!selectedReason) return;
        import('../state.js').then(mod => {
            mod.reportPost(postId, selectedReason);
            overlay.remove();
            import('../app.js').then(a => a.showToast('Signalement envoyé. Merci de veiller sur notre communauté. 🙏', 'success'));
        });
    });
}

function require_reportPost() {
    // Lazy import workaround
    return { reportPost: (...args) => import('../state.js').then(m => m.reportPost(...args)) };
}
