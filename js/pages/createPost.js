// Create Post page
import { icons } from '../icons.js';
import { navigate } from '../router.js';
import { createPost, CATEGORIES } from '../state.js';
import { showToast } from '../app.js';

const MAX_CHARS = 1000;

export function renderCreatePost() {
    const cats = CATEGORIES.filter(c => c.id !== 'all');
    return `
    <div class="page-container create-post-page">
      <div class="page-header" style="display:flex;align-items:center;gap:var(--space-md);">
        <button class="btn-icon" id="btn-back">${icons.arrowLeft}</button>
        <div>
          <h2>Nouveau post</h2>
          <p>Exprime-toi librement, tu es en sécurité ici.</p>
        </div>
      </div>

      <div id="create-step-1">
        <h3 style="margin-bottom:var(--space-md);font-size:var(--font-md);">De quoi veux-tu parler ?</h3>
        <div class="category-grid" id="cat-grid">
          ${cats.map(c => `
            <button class="category-option" data-cat="${c.id}">
              <span class="cat-emoji">${c.emoji}</span>
              ${c.label}
            </button>
          `).join('')}
        </div>

        <div class="form-group" style="margin-top:var(--space-lg);">
          <label>Ton message</label>
          <textarea id="post-content" placeholder="Écris ce que tu ressens... Tu es anonyme et en sécurité." maxlength="${MAX_CHARS}"></textarea>
          <div class="char-count" id="char-count">0 / ${MAX_CHARS}</div>
        </div>

        <div class="privacy-badge">
          ${icons.lock}
          <span>Ton post sera vérifié par notre IA avant publication pour garantir un espace sûr.</span>
        </div>

        <button class="btn-primary" id="btn-publish" disabled>Publier anonymement</button>
      </div>

      <div id="create-step-ai" style="display:none;">
        <div class="ai-check">
          <div class="ai-check-spinner"></div>
          <h3>Vérification en cours…</h3>
          <p>Notre IA analyse ton message afin de garantir la bienveillance de l'espace.</p>
        </div>
      </div>

      <div id="create-step-done" style="display:none;">
        <div class="ai-check-done">
          <div class="check-icon">✓</div>
          <h3 style="margin-bottom:var(--space-sm);">Ton post a été publié ! 🎉</h3>
          <p style="color:var(--text-secondary);margin-bottom:var(--space-xl);">Merci pour ta confiance. Les membres bienveillants pourront te répondre.</p>
          <button class="btn-primary" id="btn-go-feed">Voir le fil</button>
        </div>
      </div>
    </div>
  `;
}

export function bindCreatePostEvents() {
    let selectedCat = null;
    const catGrid = document.getElementById('cat-grid');
    const textarea = document.getElementById('post-content');
    const charCount = document.getElementById('char-count');
    const btnPublish = document.getElementById('btn-publish');

    document.getElementById('btn-back')?.addEventListener('click', () => navigate('/feed'));

    catGrid?.addEventListener('click', e => {
        const opt = e.target.closest('.category-option');
        if (!opt) return;
        catGrid.querySelectorAll('.category-option').forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        selectedCat = opt.dataset.cat;
        updatePublishBtn();
    });

    textarea?.addEventListener('input', () => {
        const len = textarea.value.length;
        charCount.textContent = `${len} / ${MAX_CHARS}`;
        charCount.className = 'char-count' + (len > 900 ? ' danger' : len > 700 ? ' warn' : '');
        updatePublishBtn();
    });

    function updatePublishBtn() {
        const content = textarea?.value.trim() || '';
        btnPublish.disabled = !selectedCat || content.length < 10;
    }

    btnPublish?.addEventListener('click', () => {
        const content = textarea.value.trim();
        if (!selectedCat || content.length < 10) return;

        // Step 1 → AI check animation
        document.getElementById('create-step-1').style.display = 'none';
        document.getElementById('create-step-ai').style.display = 'block';

        setTimeout(() => {
            // AI check → done
            createPost(content, selectedCat);
            document.getElementById('create-step-ai').style.display = 'none';
            document.getElementById('create-step-done').style.display = 'block';
        }, 2200);
    });

    document.getElementById('btn-go-feed')?.addEventListener('click', () => navigate('/feed'));
}
