// --- Distrito Zero: os mundos (andares) ---
// O andar 1 é sempre a Neon City; a partir do andar 2, cada andar sorteia um mundo. Cada mundo define o piso
// das salas, as peças que enfeitam (e bloqueiam) as salas, os inimigos comuns, o chefe da sala final e o jeito
// das passarelas e do fundo. Os pisos são desenhados uma vez por sala (distrito.js guarda em imagem).

const DISTRICT_WORLDS = {
    neon: {
        name: 'NEON CITY', styles: ['plaza', 'rooftop'], boss: 'matriarca',
        enemies: { robothug: 0.45, minirobot: 0.3, attackdrone: 0.25 }, // só robôs (inimigos-mundos.js)
        corridor: { floor: '#17112c', grate: 'rgba(120, 110, 170, 0.18)', stripe: 'rgba(255, 77, 255, 0.25)', rail: '#3ff6ff', railGlow: 'rgba(0, 255, 255, 0.25)', light: '255, 240, 200' },
    },
    web: {
        name: 'MUNDO DAS TEIAS', styles: ['web'], boss: 'neonwidow',
        enemies: { spiderling: 0.45, fly: 0.3, webspider: 0.25 }, // aranhas e moscas
        corridor: { floor: '#16131c', grate: 'rgba(200, 200, 220, 0.08)', stripe: 'rgba(200, 200, 230, 0.18)', rail: '#b8b0d0', railGlow: 'rgba(200, 190, 230, 0.15)', light: '190, 160, 255' },
    },
    cathouse: {
        name: 'CASA DO GATO', styles: ['cathouse'], boss: 'gatuno',
        enemies: { alleycat: 0.75, catlady: 0.25 }, // gatos e as velhas que arremessam gatos
        corridor: { floor: '#3a2818', grate: 'rgba(20, 10, 4, 0.35)', stripe: 'rgba(255, 200, 120, 0.12)', rail: '#b0844a', railGlow: 'rgba(255, 190, 110, 0.15)', light: '255, 200, 130' },
    },
};
const DISTRICT_WORLD_POOL = ['neon', 'web', 'cathouse']; // um andar em cada, em ordem sorteada
// Elite de cada estilo de sala: do tema do mundo (inimigos-mundos.js). Na Neon City, Esmagador na Praça e Sentinela no Telhado
Object.assign(ELITE_BY_STYLE, { plaza: 'crusher', web: 'huntress', cathouse: 'tomcat' });

// Peças de cada estilo de sala (a primeira lista vale para os padrões de arrumação do distrito.js)
const ROOM_PIECES = {
    plaza: ['tree', 'box', 'box'],
    rooftop: ['watertank', 'ac', 'antenna'],
    web: ['cocoon', 'cocoon', 'pillar'],
    cathouse: ['sofa', 'scratcher', 'box', 'bowl'],
};

// Peças novas (tamanho de colisão) e o desenho delas
Object.assign(OBSTACLE_TYPES, {
    cocoon: { r: 16 },
    sofa: { w: 96, h: 40 },
    scratcher: { r: 16 },
    bowl: { r: 10 },
});
const drawObstacleBase = drawObstacle;
drawObstacle = function (o) {
    switch (o.kind) {
        case 'cocoon': return drawCocoon(o);
        case 'sofa': return drawSofa(o);
        case 'scratcher': return drawScratcher(o);
        case 'bowl': return drawBowl(o);
    }
    return drawObstacleBase(o);
};

// Casulo de teia: alguém (ou alguma coisa) enrolado, pendurado no chão
function drawCocoon(o) {
    shadow(o.x, o.y + 4, 16, 6);
    ctx.save();
    ctx.fillStyle = '#c8c4d8';
    ctx.beginPath(); ctx.ellipse(o.x, o.y - 16, 13, 20, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8e4f4';
    ctx.beginPath(); ctx.ellipse(o.x - 4, o.y - 22, 5, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(90, 80, 120, 0.7)';
    ctx.lineWidth = 1;
    for (let k = -14; k < 20; k += 6) {
        ctx.beginPath(); ctx.moveTo(o.x - 13, o.y - 16 + k); ctx.lineTo(o.x + 13, o.y - 20 + k); ctx.stroke();
    }
    // fio subindo até o teto (some no alto)
    ctx.strokeStyle = 'rgba(220, 220, 240, 0.35)';
    ctx.beginPath(); ctx.moveTo(o.x, o.y - 36); ctx.lineTo(o.x, o.y - 90); ctx.stroke();
    ctx.restore();
}

// Sofá velho, rasgado pelas unhas, com espuma saindo
function drawSofa(o) {
    shadow(o.x + o.w / 2, o.y + o.h, o.w / 2 + 4, 8);
    ctx.save();
    ctx.fillStyle = '#5a1e28';
    ctx.fillRect(o.x, o.y - 18, o.w, o.h + 18);          // encosto e assento
    ctx.fillStyle = '#7a2a36';
    ctx.fillRect(o.x + 4, o.y - 14, o.w - 8, 14);        // encosto
    ctx.fillStyle = '#8a3442';
    ctx.fillRect(o.x + 6, o.y + 2, o.w / 2 - 8, o.h - 8);
    ctx.fillRect(o.x + o.w / 2 + 2, o.y + 2, o.w / 2 - 8, o.h - 8);
    ctx.fillStyle = '#4a161e';
    ctx.fillRect(o.x - 6, o.y - 10, 10, o.h + 10);        // braços
    ctx.fillRect(o.x + o.w - 4, o.y - 10, 10, o.h + 10);
    // rasgos e espuma
    ctx.strokeStyle = '#2a0a10';
    ctx.lineWidth = 2;
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(o.x + 14 + k * 5, o.y + 6); ctx.lineTo(o.x + 20 + k * 5, o.y + 20); ctx.stroke(); }
    ctx.fillStyle = '#f0e6c8';
    ctx.beginPath(); ctx.arc(o.x + o.w - 22, o.y + 10, 5, 0, Math.PI * 2); ctx.arc(o.x + o.w - 16, o.y + 13, 4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
}

// Arranhador: poste de corda com uma plataforma em cima
function drawScratcher(o) {
    shadow(o.x, o.y + 4, 18, 6);
    ctx.save();
    ctx.fillStyle = '#6a4a30';
    ctx.fillRect(o.x - 16, o.y - 6, 32, 10);
    ctx.fillStyle = '#c8a870';
    ctx.fillRect(o.x - 6, o.y - 46, 12, 42);
    ctx.strokeStyle = '#9a7a48';
    ctx.lineWidth = 1;
    for (let y = o.y - 44; y < o.y - 4; y += 4) { ctx.beginPath(); ctx.moveTo(o.x - 6, y); ctx.lineTo(o.x + 6, y + 2); ctx.stroke(); }
    ctx.fillStyle = '#7a5a8a';
    ctx.fillRect(o.x - 15, o.y - 54, 30, 10);
    ctx.fillStyle = '#9a7aaa';
    ctx.fillRect(o.x - 15, o.y - 54, 30, 3);
    // bolinha pendurada
    ctx.strokeStyle = '#ddd';
    ctx.beginPath(); ctx.moveTo(o.x + 12, o.y - 44); ctx.lineTo(o.x + 14, o.y - 30); ctx.stroke();
    ctx.fillStyle = '#ff4d8a';
    ctx.beginPath(); ctx.arc(o.x + 14, o.y - 27, 4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
}

// Pote de ração (cheio)
function drawBowl(o) {
    shadow(o.x, o.y + 2, 11, 4);
    ctx.save();
    ctx.fillStyle = '#ff7aa8';
    ctx.beginPath(); ctx.ellipse(o.x, o.y - 4, 11, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#b8486e';
    ctx.fillRect(o.x - 11, o.y - 4, 22, 5);
    ctx.fillStyle = '#a0662e';
    for (let k = 0; k < 7; k++) { ctx.beginPath(); ctx.arc(o.x - 6 + (k % 4) * 4, o.y - 6 + Math.floor(k / 4) * 2, 2, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
}

// --- Pisos (desenhados com a "arena" apontando para a sala, numa imagem só dela) ---
// Mundo das Teias: concreto rachado e escuro, teias nos cantos e fios cruzando o chão
function renderWebFloor(g) {
    const r = seeded(31);
    const w = arena.right - arena.left, h = arena.bottom - arena.top, pad = 22;
    g.fillStyle = '#07050c';
    g.fillRect(0, 0, g.canvas.width, g.canvas.height);
    g.fillStyle = '#16121e';
    g.fillRect(arena.left - pad, arena.top - pad, w + pad * 2, h + pad * 2);
    const tile = 60;
    for (let x = arena.left - pad; x < arena.right + pad; x += tile) {
        for (let y = arena.top - pad; y < arena.bottom + pad; y += tile) {
            g.fillStyle = `rgba(255, 255, 255, ${r() * 0.025})`;
            g.fillRect(x + 1, y + 1, tile - 2, tile - 2);
        }
    }
    // rachaduras
    g.strokeStyle = 'rgba(0, 0, 0, 0.6)';
    g.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
        let x = arena.left + r() * w, y = arena.top + r() * h;
        g.beginPath(); g.moveTo(x, y);
        for (let k = 0; k < 5; k++) { x += (r() - 0.5) * 50; y += (r() - 0.5) * 50; g.lineTo(x, y); }
        g.stroke();
    }
    // teias nos cantos
    const webAt = (cx, cy, size, a0) => {
        g.strokeStyle = 'rgba(210, 205, 235, 0.22)';
        g.lineWidth = 1;
        for (let k = 0; k <= 6; k++) {
            const a = a0 + (k / 6) * Math.PI / 2;
            g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * size, cy + Math.sin(a) * size); g.stroke();
        }
        for (let ring = size * 0.25; ring < size; ring += size * 0.2) {
            g.beginPath(); g.arc(cx, cy, ring, a0, a0 + Math.PI / 2); g.stroke();
        }
    };
    webAt(arena.left - pad, arena.top - pad, 130, 0);
    webAt(arena.right + pad, arena.top - pad, 130, Math.PI / 2);
    webAt(arena.right + pad, arena.bottom + pad, 130, Math.PI);
    webAt(arena.left - pad, arena.bottom + pad, 130, Math.PI * 1.5);
    // fios soltos cruzando o chão
    g.strokeStyle = 'rgba(210, 205, 235, 0.1)';
    for (let i = 0; i < 6; i++) {
        g.beginPath(); g.moveTo(arena.left + r() * w, arena.top - pad); g.lineTo(arena.left + r() * w, arena.bottom + pad); g.stroke();
    }
    // mureta
    g.save();
    g.strokeStyle = '#8a7ab0';
    g.lineWidth = 4;
    g.strokeRect(arena.left - pad, arena.top - pad, w + pad * 2, h + pad * 2);
    g.strokeStyle = 'rgba(63, 246, 255, 0.35)';
    g.lineWidth = 1.5;
    g.strokeRect(arena.left - pad + 6, arena.top - pad + 6, w + pad * 2 - 12, h + pad * 2 - 12);
    g.restore();
}

// Casa do Gato: assoalho de tábuas, tapetes velhos, arranhões e pegadas
function renderCatHouseFloor(g) {
    const r = seeded(57);
    const w = arena.right - arena.left, h = arena.bottom - arena.top, pad = 22;
    g.fillStyle = '#0a0604';
    g.fillRect(0, 0, g.canvas.width, g.canvas.height);
    // tábuas
    const plank = 26;
    for (let y = arena.top - pad, row = 0; y < arena.bottom + pad; y += plank, row++) {
        let x = arena.left - pad - (row % 2) * 60;
        while (x < arena.right + pad) {
            const len = 90 + r() * 120;
            const shade = 58 + r() * 14;
            g.fillStyle = `rgb(${shade + 20}, ${shade - 8}, ${shade - 30})`;
            g.fillRect(Math.max(x, arena.left - pad), y, Math.min(len, arena.right + pad - x) - 2, plank - 2);
            if (r() < 0.3) { g.fillStyle = 'rgba(40, 24, 10, 0.6)'; g.beginPath(); g.ellipse(x + len / 2, y + plank / 2, 4, 2, 0, 0, Math.PI * 2); g.fill(); }
            x += len;
        }
    }
    // tapetes
    for (let i = 0; i < 2; i++) {
        const rw = 160 + r() * 140, rh = 90 + r() * 60;
        const rx = arena.left + r() * (w - rw), ry = arena.top + r() * (h - rh);
        g.fillStyle = ['#6a1e32', '#1e4a5a'][i];
        g.fillRect(rx, ry, rw, rh);
        g.strokeStyle = ['#c89a4a', '#e0c890'][i];
        g.lineWidth = 3;
        g.strokeRect(rx + 8, ry + 8, rw - 16, rh - 16);
        g.fillStyle = 'rgba(0, 0, 0, 0.25)';
        g.fillRect(rx + rw * 0.6, ry + rh * 0.3, 20, 30); // pedaço rasgado
    }
    // arranhões
    g.strokeStyle = 'rgba(20, 10, 4, 0.55)';
    g.lineWidth = 2;
    for (let i = 0; i < 6; i++) {
        const x = arena.left + r() * w, y = arena.top + r() * h;
        for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(x + k * 6, y); g.lineTo(x + k * 6 + 14, y + 22); g.stroke(); }
    }
    // pegadas
    g.fillStyle = 'rgba(30, 16, 6, 0.4)';
    for (let i = 0; i < 10; i++) {
        const x = arena.left + r() * w, y = arena.top + r() * h;
        g.beginPath(); g.arc(x, y, 4, 0, Math.PI * 2); g.fill();
        for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(x - 5 + k * 5, y - 6, 1.8, 0, Math.PI * 2); g.fill(); }
    }
    // rodapé e parede
    g.save();
    g.fillStyle = '#3a2414';
    g.fillRect(arena.left - pad - 10, arena.top - pad - 10, w + pad * 2 + 20, 10);
    g.fillRect(arena.left - pad - 10, arena.bottom + pad, w + pad * 2 + 20, 10);
    g.fillRect(arena.left - pad - 10, arena.top - pad, 10, h + pad * 2);
    g.fillRect(arena.right + pad, arena.top - pad, 10, h + pad * 2);
    g.strokeStyle = '#c8945a';
    g.lineWidth = 3;
    g.strokeRect(arena.left - pad, arena.top - pad, w + pad * 2, h + pad * 2);
    g.restore();
}

// Fundo (o vazio entre as salas) de cada mundo: uma textura que se repete
function makeWorldVoid(worldId) {
    if (worldId === 'neon') return makeCityVoid();
    const size = 512;
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d');
    const r = seeded(worldId === 'web' ? 91 : 93);
    if (worldId === 'web') {
        // escuridão com teias enormes
        g.fillStyle = '#040309';
        g.fillRect(0, 0, size, size);
        g.strokeStyle = 'rgba(190, 180, 220, 0.12)';
        g.lineWidth = 1;
        for (let i = 0; i < 3; i++) {
            const cx = r() * size, cy = r() * size, s = 120 + r() * 120;
            for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * s, cy + Math.sin(a) * s); g.stroke(); }
            for (let ring = s * 0.2; ring < s; ring += s * 0.18) { g.beginPath(); g.arc(cx, cy, ring, 0, Math.PI * 2); g.stroke(); }
        }
        for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255, 59, 59, ${0.1 + r() * 0.3})`; g.fillRect(r() * size, r() * size, 2, 2); } // olhinhos no escuro
    } else {
        // porão escuro da casa: vigas de madeira e poeira
        g.fillStyle = '#080503';
        g.fillRect(0, 0, size, size);
        for (let y = 0; y < size; y += 64) {
            g.fillStyle = 'rgba(70, 44, 24, 0.35)';
            g.fillRect(0, y, size, 14);
        }
        for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255, 220, 160, ${r() * 0.12})`; g.fillRect(r() * size, r() * size, 2, 2); }
    }
    return c;
}

// --- Teias no chão (Mundo das Teias): quem pisa fica lento ---
const WEB_PATCH_SLOW = 12; // passos de lentidão renovados enquanto estiver em cima

function makeRoomWebs(room) {
    const webs = [];
    const n = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) {
        webs.push({
            x: room.x0 + 120 + Math.random() * (room.w - 240),
            y: room.y0 + 90 + Math.random() * (room.h - 180),
            rx: 50 + Math.random() * 30, ry: 22 + Math.random() * 10, room,
        });
    }
    return webs;
}

function updateWebPatches(webs) {
    for (const p of fighters) {
        if (p.isMob || !alive(p)) continue;
        for (const w of webs) {
            const dx = (p.x - w.x) / w.rx, dy = (p.y - w.y) / w.ry;
            if (dx * dx + dy * dy <= 1) { p.slowTimer = Math.max(p.slowTimer, WEB_PATCH_SLOW); break; }
        }
    }
}

function drawWebPatch(w) {
    ctx.save();
    ctx.strokeStyle = 'rgba(225, 220, 245, 0.45)';
    ctx.lineWidth = 1;
    for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2;
        ctx.beginPath(); ctx.moveTo(w.x, w.y); ctx.lineTo(w.x + Math.cos(a) * w.rx, w.y + Math.sin(a) * w.ry); ctx.stroke();
    }
    for (let ring = 0.3; ring <= 1; ring += 0.23) {
        ctx.beginPath(); ctx.ellipse(w.x, w.y, w.rx * ring, w.ry * ring, 0, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
}

// =====================================================================
// Tela de teste: mapa inicial (depois dos pets)
// =====================================================================
// Por enquanto, para testar os mundos que forem sendo criados: escolhe o mundo dos andares 1 a 5 (ou sorteio).
// Os outros mundos da run continuam sorteados.
const WORLD_CARDS = {
    neon: { icon: '🏙️', color: '#ff4dff' },
    web: { icon: '🕸️', color: '#b8b0d0' },
    cathouse: { icon: '🐈', color: '#ffb347' },
    mountain: { icon: '⛰️', color: '#ff8a2a' },
};

function openWorldSelection() {
    gameState = 'WORLD';
    const list = document.getElementById('world-options');
    list.innerHTML = '';
    for (const id of [...DISTRICT_WORLD_POOL, 'random']) {
        const world = DISTRICT_WORLDS[id];
        const look = WORLD_CARDS[id] || { icon: id === 'random' ? '🎲' : '❔', color: id === 'random' ? '#ffd23f' : '#3ff6ff' };
        const boss = world && world.boss && ELITE_TYPES[world.boss] ? ELITE_TYPES[world.boss].name : '';
        const card = document.createElement('button');
        card.className = 'pet-card';
        card.dataset.world = id;
        card.style.setProperty('--pet-color', look.color);
        card.innerHTML = `<span class="world-icon">${look.icon}</span><span class="pet-name">${world ? world.name : 'SORTEIO'}</span>`
            + `<span class="pet-desc">${world ? `Chefe: ${boss}` : 'Como numa run normal: o primeiro mundo é sorteado.'}</span>`;
        card.addEventListener('click', () => chooseStartWorld(id));
        card.addEventListener('mouseenter', () => sfx.play('menu_move'));
        list.appendChild(card);
    }
    showScreen(worldScreen);
    if (typeof setPadFocus === 'function') setPadFocus(null);
}

function chooseStartWorld(id) {
    sfx.play('menu_confirm');
    match.startWorld = id === 'random' ? null : id;
    startGame();
}

document.getElementById('back-to-pets').addEventListener('click', () => menuBack());
