// State management & seed data for Entre Nous

const AVATARS = ['🦊', '🐻', '🦉', '🌸', '🌙', '🦋', '🐨', '🌿', '🦜', '🐬', '🌺', '🍀', '🦁', '🐢', '🌻', '🐼'];
const ADJECTIVES = ['Doux', 'Calme', 'Sage', 'Tendre', 'Discret', 'Serein', 'Fidèle', 'Brave', 'Libre', 'Vrai', 'Sincère', 'Noble'];
const NOUNS = ['Renard', 'Hibou', 'Loup', 'Phénix', 'Panda', 'Colibri', 'Dauphin', 'Papillon', 'Lynx', 'Aigle', 'Cerf', 'Chat'];

export const CATEGORIES = [
    { id: 'all', label: 'Tout', emoji: '✨' },
    { id: 'solitude', label: 'Solitude', emoji: '🌙' },
    { id: 'anxiete', label: 'Anxiété', emoji: '🌊' },
    { id: 'travail', label: 'Vie pro', emoji: '💼' },
    { id: 'relations', label: 'Relations', emoji: '💔' },
    { id: 'sante', label: 'Santé', emoji: '🩺' },
    { id: 'famille', label: 'Famille', emoji: '🏠' },
    { id: 'confiance', label: 'Confiance', emoji: '🪞' },
    { id: 'autre', label: 'Autre', emoji: '💬' },
];

const CATEGORY_BADGE_CLASSES = {
    solitude: 'badge-purple', anxiete: 'badge-cyan', travail: 'badge-amber',
    relations: 'badge-pink', sante: 'badge-green', famille: 'badge-purple',
    confiance: 'badge-cyan', autre: 'badge-amber',
};

export function getCategoryBadgeClass(catId) {
    return CATEGORY_BADGE_CLASSES[catId] || 'badge-purple';
}

function randomFrom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function generatePseudo() { return `${randomFrom(ADJECTIVES)}${randomFrom(NOUNS)}${Math.floor(Math.random() * 99) + 1}`; }
function generateAvatar() { return randomFrom(AVATARS); }
function generateId() { return Date.now().toString(36) + Math.random().toString(36).substr(2, 9); }
function timeAgo(date) {
    const diff = Date.now() - new Date(date).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return "à l'instant";
    if (mins < 60) return `il y a ${mins}min`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `il y a ${hours}h`;
    const days = Math.floor(hours / 24);
    return `il y a ${days}j`;
}

// Seed users
const SEED_USERS = [
    { id: 'u1', pseudo: 'DouxRenard42', avatar: '🦊', password: 'demo', kindnessScore: 87, joinedAt: '2025-11-15', postsCount: 3, responsesCount: 12 },
    { id: 'u2', pseudo: 'CalmePapillon7', avatar: '🦋', password: 'demo', kindnessScore: 92, joinedAt: '2025-12-01', postsCount: 5, responsesCount: 18 },
    { id: 'u3', pseudo: 'SageHibou23', avatar: '🦉', password: 'demo', kindnessScore: 78, joinedAt: '2026-01-10', postsCount: 2, responsesCount: 8 },
    { id: 'u4', pseudo: 'TendreLoup55', avatar: '🌙', password: 'demo', kindnessScore: 65, joinedAt: '2026-01-20', postsCount: 4, responsesCount: 6 },
    { id: 'u5', pseudo: 'LibreColibri11', avatar: '🌸', password: 'demo', kindnessScore: 95, joinedAt: '2025-10-05', postsCount: 7, responsesCount: 25 },
];

// Seed posts
const SEED_POSTS = [
    {
        id: 'p1', userId: 'u2', category: 'solitude',
        content: "Je vis seul·e depuis 3 ans et certains soirs, le silence devient vraiment pesant. J'ai l'impression que personne ne remarquerait si je disparaissais pendant une semaine. Est-ce que quelqu'un d'autre ressent ça ?",
        createdAt: '2026-02-25T18:30:00', supports: 24, solidarity: 15, responseIds: ['r1', 'r2', 'r3'],
        reported: false
    },
    {
        id: 'p2', userId: 'u1', category: 'anxiete',
        content: "Chaque matin, j'ai une boule au ventre avant d'aller travailler. Mon cœur s'emballe, mes mains tremblent. J'ai peur que mes collègues s'en aperçoivent et me jugent. La pression est devenue insupportable.",
        createdAt: '2026-02-25T16:00:00', supports: 31, solidarity: 22, responseIds: ['r4', 'r5'],
        reported: false
    },
    {
        id: 'p3', userId: 'u4', category: 'travail',
        content: "Mon manager me fait des remarques humiliantes en réunion. Je n'ose rien dire parce que j'ai peur de perdre mon emploi. Je rentre chez moi épuisé·e et je n'arrive même plus à profiter de mes soirées.",
        createdAt: '2026-02-25T14:15:00', supports: 18, solidarity: 12, responseIds: ['r6'],
        reported: false
    },
    {
        id: 'p4', userId: 'u5', category: 'relations',
        content: "Après 5 ans de relation, on s'est séparé·e·s. Je sais que c'était la bonne décision mais certains soirs je tends le bras dans le lit et l'absence me frappe comme une vague. Comment on réapprend à être seul·e ?",
        createdAt: '2026-02-25T10:45:00', supports: 42, solidarity: 28, responseIds: ['r7', 'r8', 'r9'],
        reported: false
    },
    {
        id: 'p5', userId: 'u3', category: 'confiance',
        content: "J'évite les miroirs. J'évite les photos de groupe. J'évite les endroits où je pourrais être vu·e. Mon reflet ne me correspond pas et je ne sais plus comment m'accepter tel·le que je suis.",
        createdAt: '2026-02-24T22:00:00', supports: 37, solidarity: 19, responseIds: ['r10', 'r11'],
        reported: false
    },
    {
        id: 'p6', userId: 'u1', category: 'famille',
        content: "Mes parents n'ont jamais accepté mes choix de vie. Chaque repas de famille est un tribunal. J'hésite entre couper les ponts et continuer à encaisser. Comment vous gérez les familles toxiques ?",
        createdAt: '2026-02-24T19:30:00', supports: 29, solidarity: 16, responseIds: [],
        reported: false
    },
    {
        id: 'p7', userId: 'u5', category: 'sante',
        content: "On m'a diagnostiqué une maladie chronique il y a 2 mois. Je n'en ai parlé à personne dans mon entourage. Je porte ce poids seul·e et certains jours, j'ai juste besoin que quelqu'un me dise que ça va aller.",
        createdAt: '2026-02-24T15:00:00', supports: 55, solidarity: 34, responseIds: ['r12'],
        reported: false
    },
    {
        id: 'p8', userId: 'u2', category: 'anxiete',
        content: "Les réseaux sociaux me rendent malade. Tout le monde a l'air heureux, épanoui, en couple parfait. Et moi je scroll à 3h du matin en me comparant. J'ai désinstallé Instagram aujourd'hui. Premier pas ?",
        createdAt: '2026-02-24T03:00:00', supports: 48, solidarity: 31, responseIds: ['r13', 'r14'],
        reported: false
    },
    {
        id: 'p9', userId: 'u3', category: 'solitude',
        content: "Étudiant en première année. Tout le monde a l'air d'avoir trouvé son groupe sauf moi. Je mange seul à la cafétéria en faisant semblant d'être occupé sur mon téléphone. C'est vraiment dur.",
        createdAt: '2026-02-23T12:30:00', supports: 63, solidarity: 41, responseIds: ['r15', 'r16', 'r17'],
        reported: false
    },
    {
        id: 'p10', userId: 'u4', category: 'travail',
        content: "J'ai 45 ans et je suis au chômage depuis 8 mois. Chaque candidature sans réponse érode un peu plus ma confiance. Ma famille me dit de \"positiver\" mais ils ne comprennent pas le vide que je ressens chaque matin.",
        createdAt: '2026-02-23T09:00:00', supports: 38, solidarity: 25, responseIds: [],
        reported: false
    },
];

// Seed responses
const SEED_RESPONSES = [
    { id: 'r1', postId: 'p1', userId: 'u5', content: "Tu n'es pas seul·e à ressentir ça. Moi aussi, certains soirs, le silence est assourdissant. Mais le fait que tu en parles ici, c'est déjà un acte de courage. On est là. 💜", createdAt: '2026-02-25T19:00:00', comforting: 12 },
    { id: 'r2', postId: 'p1', userId: 'u1', content: "J'ai vécu ça pendant 2 ans. Ce qui m'a aidé : j'ai rejoint un club de lecture local. Pas pour les livres, juste pour avoir des voix humaines autour de moi. Petit pas par petit pas.", createdAt: '2026-02-25T19:30:00', comforting: 8 },
    { id: 'r3', postId: 'p1', userId: 'u3', content: "Si tu disparaissais une semaine, moi je le remarquerais maintenant. Prends soin de toi. ✨", createdAt: '2026-02-25T20:00:00', comforting: 18 },
    { id: 'r4', postId: 'p2', userId: 'u5', content: "L'anxiété au travail, c'est tellement fréquent mais personne n'en parle. As-tu pensé à consulter un·e professionnel·le ? Pas comme un aveu de faiblesse, mais comme un acte de courage.", createdAt: '2026-02-25T17:00:00', comforting: 14 },
    { id: 'r5', postId: 'p2', userId: 'u2', content: "Technique qui m'aide : avant chaque réunion, je mets mes deux pieds à plat, je respire 4-7-8 (inspirer 4s, retenir 7s, expirer 8s). Ça ne résout pas tout mais ça aide.", createdAt: '2026-02-25T17:45:00', comforting: 9 },
    { id: 'r6', postId: 'p3', userId: 'u5', content: "Ce que tu décris s'appelle du harcèlement moral. Tu as des droits. Note chaque incident avec date et détails. Tu n'es pas obligé·e de subir ça.", createdAt: '2026-02-25T15:00:00', comforting: 11 },
    { id: 'r7', postId: 'p4', userId: 'u1', content: "On ne réapprend pas à être seul·e. On apprend à se redécouvrir. Et c'est un voyage qui prend du temps. Sois patient·e avec toi-même. 🤍", createdAt: '2026-02-25T11:30:00', comforting: 22 },
    { id: 'r8', postId: 'p4', userId: 'u3', content: "6 mois après ma rupture, j'ai commencé à apprécier le silence que je redoutais. Il est devenu mon espace. Ça viendra pour toi aussi.", createdAt: '2026-02-25T12:00:00', comforting: 15 },
    { id: 'r9', postId: 'p4', userId: 'u4', content: "La vague va s'espacer. Au début c'est toutes les 5 minutes, puis toutes les heures, puis certains jours tu oublieras. Et c'est ok d'oublier.", createdAt: '2026-02-25T13:00:00', comforting: 19 },
    { id: 'r10', postId: 'p5', userId: 'u2', content: "Ton reflet ne te définit pas. Ta générosité, ta présence ici, ta vulnérabilité — c'est ça qui fait qui tu es. Les miroirs mentent, les cœurs non.", createdAt: '2026-02-25T00:00:00', comforting: 16 },
    { id: 'r11', postId: 'p5', userId: 'u5', content: "J'ai passé des années à fuir les miroirs. La thérapie m'a aidé·e à faire la paix avec mon reflet. Pas à l'aimer tous les jours, mais à l'accepter. C'est un processus. 💛", createdAt: '2026-02-25T01:00:00', comforting: 20 },
    { id: 'r12', postId: 'p7', userId: 'u1', content: "Ça va aller. Vraiment. Tu portes déjà beaucoup et tu as le droit de chercher du soutien. Quand tu seras prêt·e, parle à quelqu'un de confiance. En attendant, on est là.", createdAt: '2026-02-24T16:00:00', comforting: 25 },
    { id: 'r13', postId: 'p8', userId: 'u3', content: "C'est un énorme premier pas ! J'ai fait pareil il y a 6 mois. Les premières semaines sont dures, mais après tu réalises à quel point tu te comparais pour rien.", createdAt: '2026-02-24T08:00:00', comforting: 13 },
    { id: 'r14', postId: 'p8', userId: 'u4', content: "Le bonheur des réseaux sociaux est une mise en scène. Ici, on est vrais. Et c'est mille fois plus beau.", createdAt: '2026-02-24T09:00:00', comforting: 17 },
    { id: 'r15', postId: 'p9', userId: 'u5', content: "J'étais exactement à ta place il y a 3 ans. Maintenant j'ai des ami·e·s incroyables. Ça prend du temps. Essaie de parler à la personne à côté de toi en amphi, juste un \"salut\". C'est comme ça que ça commence.", createdAt: '2026-02-23T13:00:00', comforting: 28 },
    { id: 'r16', postId: 'p9', userId: 'u1', content: "Tu n'es PAS le/la seul·e à manger seul·e. Beaucoup font semblant aussi. Peut-être que la personne à la table d'à côté attend aussi qu'on vienne vers elle.", createdAt: '2026-02-23T14:00:00', comforting: 21 },
    { id: 'r17', postId: 'p9', userId: 'u2', content: "Premier semestre = le plus dur. Rejoins une asso, n'importe laquelle. C'est le meilleur raccourci vers des rencontres authentiques. Tu vas trouver ta tribu, promis. 🌟", createdAt: '2026-02-23T15:00:00', comforting: 16 },
];

// Seed reported content for moderation
const SEED_REPORTS = [
    {
        id: 'rp1', postId: 'p_reported1', reason: 'harcelement', aiScore: 0.89, status: 'pending', reportedAt: '2026-02-25T20:00:00',
        post: { userId: 'u_anon', content: "Les gens comme toi méritent d'être seuls. Tu es pathétique.", category: 'solitude' }
    },
    {
        id: 'rp2', postId: 'p_reported2', reason: 'contenu_haineux', aiScore: 0.72, status: 'pending', reportedAt: '2026-02-25T18:00:00',
        post: { userId: 'u_anon2', content: "Arrêtez de vous plaindre, vous êtes tous faibles. La dépression c'est juste de la paresse.", category: 'autre' }
    },
    {
        id: 'rp3', postId: 'p_reported3', reason: 'spam', aiScore: 0.45, status: 'pending', reportedAt: '2026-02-25T15:00:00',
        post: { userId: 'u_anon3', content: "Achetez mes produits miracles pour guérir l'anxiété en 3 jours ! Lien dans mon profil.", category: 'sante' }
    },
];

// ============ STATE ============

const STORAGE_KEY = 'entreNous_state';

function loadState() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) return JSON.parse(saved);
    } catch (e) { /* ignore */ }
    return null;
}

function getDefaultState() {
    return {
        currentUser: null,
        users: [...SEED_USERS],
        posts: [...SEED_POSTS],
        responses: [...SEED_RESPONSES],
        reports: [...SEED_REPORTS],
        settings: { notifications: true, darkMode: true },
    };
}

let state = loadState() || getDefaultState();
let listeners = [];

export function getState() { return state; }

export function setState(updater) {
    state = typeof updater === 'function' ? updater(state) : { ...state, ...updater };
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
    listeners.forEach(fn => fn(state));
}

export function subscribe(fn) {
    listeners.push(fn);
    return () => { listeners = listeners.filter(l => l !== fn); };
}

// ============ ACTIONS ============

export function createAccount(pseudo, password) {
    const user = {
        id: generateId(),
        pseudo: pseudo || generatePseudo(),
        avatar: generateAvatar(),
        password,
        kindnessScore: 50,
        joinedAt: new Date().toISOString().split('T')[0],
        postsCount: 0,
        responsesCount: 0,
    };
    setState(s => ({ ...s, users: [...s.users, user], currentUser: user }));
    return user;
}

export function login(pseudo, password) {
    const user = state.users.find(u => u.pseudo === pseudo && u.password === password);
    if (user) {
        setState(s => ({ ...s, currentUser: user }));
        return user;
    }
    return null;
}

export function logout() { setState(s => ({ ...s, currentUser: null })); }

export function createPost(content, category) {
    const post = {
        id: generateId(),
        userId: state.currentUser.id,
        category,
        content,
        createdAt: new Date().toISOString(),
        supports: 0,
        solidarity: 0,
        responseIds: [],
        reported: false,
    };
    setState(s => ({
        ...s,
        posts: [post, ...s.posts],
        currentUser: { ...s.currentUser, postsCount: (s.currentUser.postsCount || 0) + 1 },
        users: s.users.map(u => u.id === s.currentUser.id ? { ...u, postsCount: (u.postsCount || 0) + 1 } : u),
    }));
    return post;
}

export function addResponse(postId, content) {
    const resp = {
        id: generateId(),
        postId,
        userId: state.currentUser.id,
        content,
        createdAt: new Date().toISOString(),
        comforting: 0,
    };
    setState(s => ({
        ...s,
        responses: [...s.responses, resp],
        posts: s.posts.map(p => p.id === postId ? { ...p, responseIds: [...p.responseIds, resp.id] } : p),
        currentUser: { ...s.currentUser, responsesCount: (s.currentUser.responsesCount || 0) + 1 },
        users: s.users.map(u => u.id === s.currentUser.id ? { ...u, responsesCount: (u.responsesCount || 0) + 1 } : u),
    }));
    return resp;
}

export function toggleSupport(postId) {
    setState(s => ({
        ...s,
        posts: s.posts.map(p => p.id === postId ? { ...p, supports: p.supports + 1 } : p),
    }));
}

export function toggleSolidarity(postId) {
    setState(s => ({
        ...s,
        posts: s.posts.map(p => p.id === postId ? { ...p, solidarity: p.solidarity + 1 } : p),
    }));
}

export function markComforting(responseId) {
    setState(s => ({
        ...s,
        responses: s.responses.map(r => r.id === responseId ? { ...r, comforting: r.comforting + 1 } : r),
    }));
}

export function reportPost(postId, reason) {
    const post = state.posts.find(p => p.id === postId);
    if (!post) return;
    const report = {
        id: generateId(),
        postId,
        reason,
        aiScore: (Math.random() * 0.5 + 0.4).toFixed(2),
        status: 'pending',
        reportedAt: new Date().toISOString(),
        post: { userId: post.userId, content: post.content, category: post.category },
    };
    setState(s => ({
        ...s,
        reports: [...s.reports, report],
        posts: s.posts.map(p => p.id === postId ? { ...p, reported: true } : p),
    }));
}

export function moderateReport(reportId, action) {
    setState(s => ({
        ...s,
        reports: s.reports.map(r => r.id === reportId ? { ...r, status: action } : r),
    }));
}

export function getUser(userId) {
    return state.users.find(u => u.id === userId) || { pseudo: 'Anonyme', avatar: '👤', kindnessScore: 50 };
}

export function getPostResponses(postId) {
    return state.responses.filter(r => r.postId === postId);
}

export { timeAgo, generatePseudo };
