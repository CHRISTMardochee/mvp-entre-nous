// Entre Nous — Main Application
import { icons } from './icons.js';
import { initRouter, navigate, getCurrentRoute } from './router.js';
import { getState, subscribe, logout } from './state.js';
import { renderLanding, bindLandingEvents } from './pages/landing.js';
import { renderFeed, bindFeedEvents } from './pages/feed.js';
import { renderCreatePost, bindCreatePostEvents } from './pages/createPost.js';
import { renderPostDetail, bindPostDetailEvents } from './pages/postDetail.js';
import { renderProfile, bindProfileEvents } from './pages/profile.js';
import { renderModeration, bindModerationEvents } from './pages/moderation.js';
import { renderSettings, bindSettingsEvents } from './pages/settings.js';

const app = document.getElementById('app');

// Toast system
export function showToast(message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `${type === 'success' ? '✅' : '❌'} ${message}`;
    container.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(100px)'; setTimeout(() => toast.remove(), 300); }, 3500);
}

// Layout wrapper
function renderLayout(pageContent, activeRoute) {
    const s = getState();
    const user = s.currentUser;
    if (!user) return pageContent;

    const navItems = [
        { path: '/feed', label: 'Fil', icon: icons.home },
        { path: '/profile', label: 'Profil', icon: icons.user },
        { path: '/moderation', label: 'Modération', icon: icons.shield },
        { path: '/settings', label: 'Paramètres', icon: icons.settings },
    ];

    return `
    <!-- Mobile Header -->
    <div class="mobile-header">
      <div style="display:flex;align-items:center;gap:var(--space-sm);">
        <div class="logo-icon">🤝</div>
        <h1>Entre Nous</h1>
      </div>
      <button class="btn-icon" onclick="window.location.hash='/profile'">
        <span style="font-size:18px;">${user.avatar}</span>
      </button>
    </div>

    <div class="app-layout">
      <!-- Sidebar (Desktop) -->
      <aside class="sidebar">
        <div class="sidebar-logo">
          <div class="logo-icon">🤝</div>
          <h1>Entre Nous</h1>
        </div>
        <nav class="sidebar-nav">
          ${navItems.map(item => `
            <div class="nav-item ${activeRoute === item.path || (activeRoute.startsWith('/post/') && item.path === '/feed') || (activeRoute === '/create' && item.path === '/feed') ? 'active' : ''}" data-nav="${item.path}">
              ${item.icon}
              <span>${item.label}</span>
            </div>
          `).join('')}
        </nav>
        <div class="sidebar-footer">
          <div class="sidebar-user" data-nav="/profile">
            <div class="user-avatar">${user.avatar}</div>
            <div class="user-info">
              <div class="user-name">${user.pseudo}</div>
              <div class="user-score">💜 ${user.kindnessScore || 50}% bienveillance</div>
            </div>
          </div>
        </div>
      </aside>

      <!-- Main Content -->
      <main class="main-content">
        ${pageContent}
      </main>
    </div>

    <!-- Bottom Nav (Mobile) -->
    <nav class="bottom-nav">
      ${navItems.map(item => `
        <div class="bottom-nav-item ${activeRoute === item.path ? 'active' : ''}" data-nav="${item.path}">
          ${item.icon}
          <span>${item.label}</span>
        </div>
      `).join('')}
    </nav>
  `;
}

// Route handler
function handleRoute(route) {
    const s = getState();
    let pageHTML = '';
    let isProtected = true;

    if (route === '/' || route === '') {
        pageHTML = renderLanding();
        isProtected = false;
        if (pageHTML === '') return; // redirected
    }

    // Guard: redirect if not logged in
    if (isProtected && !s.currentUser) {
        navigate('/');
        return;
    }

    if (route === '/feed') {
        pageHTML = renderFeed();
    } else if (route === '/create') {
        pageHTML = renderCreatePost();
    } else if (route.startsWith('/post/')) {
        const postId = route.split('/post/')[1];
        pageHTML = renderPostDetail(postId);
    } else if (route === '/profile') {
        pageHTML = renderProfile();
    } else if (route === '/moderation') {
        pageHTML = renderModeration();
    } else if (route === '/settings') {
        pageHTML = renderSettings();
    } else if (!isProtected) {
        // Landing already set
    } else {
        pageHTML = `<div class="page-container"><div class="empty-state"><div class="empty-icon">🔍</div><h3>Page introuvable</h3></div></div>`;
    }

    // Wrap in layout if authenticated
    if (s.currentUser && route !== '/' && route !== '') {
        app.innerHTML = renderLayout(pageHTML, route);
    } else {
        app.innerHTML = pageHTML;
    }

    // Bind events
    bindGlobalNav();
    if (route === '/' || route === '') bindLandingEvents();
    else if (route === '/feed') bindFeedEvents();
    else if (route === '/create') bindCreatePostEvents();
    else if (route.startsWith('/post/')) bindPostDetailEvents(route.split('/post/')[1]);
    else if (route === '/profile') bindProfileEvents();
    else if (route === '/moderation') bindModerationEvents();
    else if (route === '/settings') bindSettingsEvents();

    // Scroll to top
    window.scrollTo(0, 0);
}

function bindGlobalNav() {
    document.querySelectorAll('[data-nav]').forEach(el => {
        el.addEventListener('click', () => navigate(el.dataset.nav));
    });
}

// Init
initRouter(handleRoute);
