// Simple hash-based router for Entre Nous SPA

let currentRoute = '';
let routeHandler = null;

export function initRouter(handler) {
    routeHandler = handler;
    window.addEventListener('hashchange', () => handleRoute());
    handleRoute();
}

function handleRoute() {
    const hash = window.location.hash.slice(1) || '/';
    currentRoute = hash;
    if (routeHandler) routeHandler(hash);
}

export function navigate(path) {
    window.location.hash = path;
}

export function getCurrentRoute() {
    return currentRoute || window.location.hash.slice(1) || '/';
}
