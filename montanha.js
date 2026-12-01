// --- Distrito Zero: a Montanha ---
// O quarto mundo: salas de rocha com cascalho, neve e rachaduras de brasa; inimigos de pedra (Golem, que racha em
// dois Seixos ao cair, e o Seixo); e o chefe, o Colosso da Montanha, um pedaço da montanha com braços que causa
// terremotos. Carregado depois do mundos.js (usa o que ele define) e do distrito.js.

// Gerado por stone_sprites.py (64x64, olhando para a direita)
// --- Golem de pedra (Montanha) ---
// Pedregulho com pernas curtas, braços de rocha e um cristal laranja no peito. Ao cair, racha em dois Seixos.
pixelCharacters.stonegolem = {
    size: 64,
    legStart: 50,
    palette: {
        K: OUTLINE, S: '#8a8078', s: '#5e564f', A: '#9a9086', a: '#6a6158', D: '#3e3833', L: '#b4aa9c', M: '#6a8a4a', m: '#4a6a32', C: '#ff8a2a', c: '#ffd08a',
    },
    idle: [
        '',
        '',
        '',
        '',
        '',
        '....................................KK',
        '..................................KKMMKKKKKK',
        '.................................KsMmmMLLLLLK',
        '................................KsSmSSmSSSSSLK',
        '................................KsSSSSSSSSSSSK',
        '...............................KsSSSSSSSSSSSSLK',
        '...............................KsSSSSSSCcCSSCCK',
        '.............................KKKsSSSSSSCCCSSCCLK',
        '...........................KKsLLSSSSSSSSSSSSSSsK',
        '.........................KKsLSSSSSSSSSSSSSSSSSK',
        '.......................KKsLMMSSSSSSSSSSSSSSSSSK',
        '.....................KKsLMMmmSSSSSSSSSDDDDDDDDK',
        '....................KsLMMmmSSSSSSSSSSSSSSSSSSK',
        '...................KsSMmmSSKKKKSSSSSSSSSSSSSSK',
        '..................KsSSmSSKKaLLLKKSSSSSSSSSSSSK',
        '..................KsSSSSKaLAAAALLKSSSSSSSSSSSLK',
        '..................KsSSSSKaAAAAAAAKSSSSSSSSSSSSK',
        '.................KsMSSSKaAAAAAAAALKSSSSSSSSSSSLK',
        '.................KMmSSSKaAAAAAAAAAKSSSSSSSSSSSSLK',
        '.................KmSSSSKaAAAAAAAAALKSSSSSSSSSSSSK',
        '................KsSSSSSKaAAAAAAAAAAKCSSSSSSSSSSSK',
        '................KsSSSSSSKaAAAAAAAAAKCCSSSSSSSSSSK',
        '................KsSSSSSSKaAAAAAAAAALKCCSSSSSSSSSK',
        '...............KsSSSSSSSKaAAAAAAAAAAKCCSSSSSSSSSK',
        '...............KsSSSSSSSSKaAAAAAAAAAKCSCSSSSSSSSK',
        '...............KsSSSSSSSSKaAAAAAAAAALKSSCCSSSSSSK',
        '...............KsSSSSSSSSKaAAAAAAAAAAKSSSSSSSSSsK',
        '...............KsSSSSSSSSSKaAAAAAAAAALKSSSSSSSSK',
        '...............KsSSSSSSSSSKaAAAAAAAAAAKSSSSSSSSK',
        '...............KsSSSSSSSSSSKaAAAAAAAAAKSSSSSSSSK',
        '...............KsSSSSSSSSSSKaAAAAAAAAALKSSSSSSSsK',
        '..............KsSSSSSSSSSSSKaAAAAAAAAAAKSSSSSSSsK',
        '..............KsSSSSSSSSSSSSKaAAAAAAAAAKSSSSSSSsK',
        '..............KsSSSSDSSSSSSSKaAAAAAAAAALKKSSSSSssK',
        '..............KsSSSSSDDSSSSSKaAAAAaAAAAALKKSSSSsssK',
        '..............KsSSSSSSSSSSSSSKaAAAaAAAAAALKSSSSsssK',
        '..............KsSSSSSSSSSSSSSKaAAAaAAAAAAALKSSssssK',
        '..............KsSSSSSSSSSSSSSSKaAAAAAAAAAAAKSSssssK',
        '...............KsSSSSSSSSSSSSSKaAAAAAAAAAAAKSsssssK',
        '................KsSSSSSSSSSSSSKaAAAAAAAAAAAKSsssssK',
        '.................KsSSSSSSSSSSSKaAAAAAAAAAAAKsssssK',
        '.................KsSSSSSSSSSSSKaAAAAAAAAAAaKsssKK',
        '..................KsSSSSSSSSSSSKaAAAAAAAAaKKKKK',
        '...................KsSSSSSSSSSSKKaAAAaaaaaKK',
        '....................KsSSSSSSSSSSKKaaaaaaKKK',
        '.....................KsSSSSSSSssKsKKKKKKSK',
        '.....................KsSSSSSSSKKKsSSSSSSSK',
        '.....................KsSSSSSSSK.KsSSSSSSSK',
        '.....................KsSSSSSSSK.KsSSSSSSSK',
        '.....................KsSSSSSSSK.KsSSSSSSSK',
        '.....................KsSSSSSSSK.KsSSSSSSSK',
        '.....................KsSSSSSSSK.KsSSSSSSSK',
        '.....................KssssssssK.KssssssssK',
        '....................KDDDDDDDDDDKDDDDDDDDDDK',
        '....................KDDDDDDDDDDKDDDDDDDDDDK',
        '....................KDDDDDDDDDDKDDDDDDDDDDK',
        '....................KDDDDDDDDDDKDDDDDDDDDDK',
        '.....................KKKKKKKKKK.KKKKKKKKKK',
    ],
    attack: {
        0: '....................................KKaAAAAAKK',
        1: '...................................KaLAAAAAALLK',
        2: '..................................KaALLLLAAAAALK',
        3: '..................................KaAAAAAAAAAAAKKKK',
        4: '.................................KaAAAAAAAAAAAALKssKK',
        5: '.................................KaAAAAAAAAAAAAAKssssK',
        6: '.................................KaAAAAAAAAAAAAAKssssK',
        7: '.................................KaAAAAAAAAAAAAaKsssssK',
        8: '................................KKaAAAAAAAAAAAAKssssssK',
        9: '................................KKaAAAAAAAAAAAaKssssssK',
        10: '...............................KKaAAAAAAAAAAaaKsssssssK',
        11: '...............................KKaAAAAAAAAAAKKsssssssK',
        12: '.............................KKKaAAAAAAAAAAaKCSssssssK',
        13: '...........................KKsKaAAAAaAAAAAaKSSSssssKK',
        14: '.........................KKsLSKaAAAAaAAAAAKKSSssssK',
        15: '.......................KKsLMMKaAAAAaAAAAAaKSSSsssK',
        16: '.....................KKsLMMmKKaAAAAAAAAAAKDDDDssK',
        17: '....................KsLMMmmSKaAAAAAAAAAAaKSSSssK',
        18: '...................KsSMmmSSKaAAAAAAAAAAaKSSSSsK',
        19: '..................KsSSmSSSSKaAAAAAAAAAAKKSSSSK',
        20: '..................KsSSSSSSKaAAAAAAAAAAaKSSSSSLK',
        21: '..................KsSSSSSSKaAAAAAAAAAAKSSSSSSSK',
        22: '.................KsMSSSSSSKaAAAAAAAAAaKSSSSSSSLK',
        23: '.................KMmSSSSSSKaAAAAAAAAaKSSSSSSSSSLK',
        24: '.................KmSSSSSSSSKaAAAAAAAKKSSSSSSSSSSK',
        25: '................KsSSSSSSSSSKaaAAAAaaKSSSSSSSSSSSK',
        26: '................KsSSSSSSDSSSKKaaaaKKCCSSSSSSSSSSK',
        27: '................KsSSSSSSSDSSSSKKKKCCcCCSSSSSSSSSK',
        28: '...............KsSSSSSSSSDSSSSSSSCCcCCCSSSSSSSSSK',
        29: '...............KsSSSSSSSSSDSSSSSSSCCCCSCSSSSSSSSK',
        30: '...............KsSSSSSSSSSSSSSSSSSCCCCSSCCSSSSSSK',
        31: '...............KsSSSSSSSSSSSSSSSSSSCCSSSSSSSSSSsK',
        32: '...............KsSSSSSSSSSSSSSSSSSSCCSSSSSSSSSSK',
        33: '...............KsSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSK',
        34: '...............KsSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSK',
        35: '...............KsSSSSSSSSSSSSSSSSSSSCSSSSSSSSSSK',
        36: '..............KsSSSSSSSSSSSSSSSSSSSCSSSSSSSSSSSK',
        37: '..............KsSSSSSSSSSSSSSSSSSSSCSSSSSSSSSSSK',
        38: '..............KsSSSSDSSSSSSSSSSSSSCSSSSSSSSSSSSK',
        39: '..............KsSSSSSDDSSSSSSSSSSSSSSSSSSSSSSSSK',
        40: '..............KsSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSsK',
        41: '..............KsSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSK',
        42: '..............KsSSSSSSSSSSSSSSSSSSSSSSSSSSSSSsK',
        43: '...............KsSSSSSSSSSSSSSSSSSSSSSSSSSSSSK',
        44: '................KsSSSSSSSSSSSSSSSSSSSSSSDSSSsK',
        45: '.................KsSSSSSSSSSSSSSSSSSSSSSSDSSK',
        46: '.................KsSSSSSSSSSSSSSSSSSSSSSSSSsK',
        47: '..................KsSSSSSSSSSSSSSSSSSSSSSSSK',
        48: '...................KsSSSSSSSSSSSSSSSSSSSSSsK',
        49: '....................KsSSSSSSSSSSsSSSSSSSSsK',
        50: '.....................KsSSSSSSSssKsSSSSSSSK',
    },
};
characterArt.stonegolem = makePixelArt('stonegolem');

// --- Seixo (Montanha) ---
// Pedrinha redonda com perninhas e olhos de brasa: rápida, fraca, dá cabeçada.
pixelCharacters.rockling = {
    size: 64,
    legStart: 52,
    palette: {
        K: OUTLINE, S: '#8a8078', s: '#5e564f', A: '#9a9086', a: '#6a6158', D: '#3e3833', L: '#b4aa9c', M: '#6a8a4a', m: '#4a6a32', C: '#ff8a2a', c: '#ffd08a',
    },
    idle: [
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '............................KKKKKKKK',
        '.........................KKKsLLLLLLLKKK',
        '.......................KKsLLMMMMMMMMLLLKK',
        '......................KsLMMMMMMMMMMMMMMLLK',
        '.....................KsSMMMMMMMMMMMMMMMMSLK',
        '....................KsSSMMMMMMMMMMMMMMMMSSLK',
        '...................KsSSSSMMMMMMMMMMMMMMSSSSLK',
        '..................KsSSSSSSSSMMMMMMMMSSSSSSSSLK',
        '..................KsSSSSSSSSSSSSSSSSSSSSSSSSSK',
        '.................KsSSSSSSSSSSSSSSSSSSSSSSSSSSLK',
        '.................KsSSSSSSSSSSSSSSSSSSDDDDSDDDDK',
        '................KsSSSSSSSSSSSSSSSSSSSSSSSSSSSSLK',
        '................KsSSSSSSSSSSSSSSSSSSSScCCSSCCSSK',
        '................KsSSSSSSSSSSSSSSSSSSSSCCCSSCCSSK',
        '................KsSSSSSSSSSSSSSSSSSSSSSSSSSSSSSK',
        '................KsSSSSSSSSSSSSSSSSSSSSSSSSSSSSSK',
        '................KsSSSSSSSSSSSSSSSSSSSSSSSSSSSSSK',
        '................KsSSSSSSSSDSSSSSSSSSSSSSSSSSSSSK',
        '................KsSSSSSSSSSDSSSSSSSSSSSSSSSSSSsK',
        '.................KsSSSSSSSSDSSSSSSSSSSSSSSSSSSK',
        '.................KsSSSSSSSSSSSSSSSSSSSSSSSSSSsK',
        '..................KsSSSSSSSSSSSSSSSSSSSSSSSSSK',
        '..................KsSSSSSSSSSSDSSSSSSSSSSSSSsK',
        '...................KsSSSSSSSSSSSSSSSSSSSSSSsK',
        '....................KsSSSSSSSSSSSSSSSSSSSSsK',
        '.....................KsSSSSSSSSSSSSSSSSSSsK',
        '......................KssSSSSSSSSSSSSSSssK',
        '.......................KKsssSSSSSSSSsssKK',
        '.........................KDDssssssssDDDK',
        '.........................KDDDDKKKKKDDDDK',
        '.........................KDDDDK...KDDDDK',
        '.........................KDDDDK...KDDDDK',
        '.........................KDDDDK...KDDDDK',
        '........................KDDDDDDK.KDDDDDDK',
        '........................KDDDDDDK.KDDDDDDK',
        '........................KDDDDDDK.KDDDDDDK',
        '.........................KKKKKK...KKKKKK',
    ],
    attack: {
        23: '................................KKKKKKKK',
        24: '.............................KKKsLLLLLLLKKK',
        25: '...........................KKsLLSSSSSSSSLLLKK',
        26: '..........................KsLSSSSSSSSSSSSSSLLK',
        27: '.........................KsSSSSSMMMMMMMMSSSSSLK',
        28: '........................KsSSSMMMMMMMMMMMMMMSSSLK',
        29: '.......................KsSSSMMMMMMMMMMMMMMMMSSSLK',
        30: '......................KsSSSSMMMMMMMMMMMMMMMMSSSSLK',
        31: '......................KsSSSSSMMMMMMMMMMMMMMSSSSSSK',
        32: '.....................KsSSSSSSSSSMMMMMMMMSSSSSSSSSLK',
        33: '.....................KsSSSSSSSSSSSSSSSSSSSSSSSSSSSK',
        34: '....................KsSSSSSSSSSSSSSSSSSSSSSSSSSSSSLK',
        35: '....................KsSSSSSSSSSSSSSSSSSSSDDDDSDDDDSK',
        36: '....................KsSSSSSSSSSSSSSSSSSSSSSSSSSSSSSK',
        37: '....................KsSSSSSSSSSSSSSSSSSSSScCCSSCCSSK',
        38: '....................KsSSSSSSSSSSSSSSSSSSSSCCCSSCCSSK',
        39: '....................KsSSSSSSSSSSSSSSSSSSSSSSSSSSSSSK',
        40: '....................KsSSSSSSSSSSSSSSSSSSSSSSSSSSSSSK',
        41: '....................KsSSSSSSSSSSSSSSSSSSSSSSSSSSSSsK',
        42: '.....................KsSSSSSSSDSSSSSSSSSSSSSSSSSSSK',
        43: '.....................KsSSSSSSSSDSSSSSSSSSSSSSSSSSsK',
        44: '......................KsSSSSSSSDSSSSSSSSSSSSSSSSSK',
        45: '......................KsSSSSSSSSSSSSSSSSSSSSSSSSsK',
        46: '.......................KsSSSSSSSSSSSSSSSSSSSSSSsK',
        47: '........................KsSSSSSSSSDSSSSSSSSSSSsK',
        48: '.........................KsSSSSSSSSSSSSSSSSSSsK',
        49: '..........................KssSSSSSSSSSSSSSSssK',
        50: '...........................KKsssSSSSSSSSsssKK',
        51: '..........................KKKKKKssssssssKKK',
        52: '.........................KDDDDK.KKKDDDDK',
        53: '.........................KDDDDK...KDDDDK',
        54: '.........................KDDDDK...KDDDDK',
    },
};
characterArt.rockling = makePixelArt('rockling');

// =====================================================================
// O mundo
// =====================================================================
DISTRICT_WORLDS.mountain = {
    name: 'MONTANHA', styles: ['mountain'], boss: 'colossus',
    enemies: { rockling: 0.6, stonegolem: 0.4 }, // só pedra
    corridor: { floor: '#2a231d', grate: 'rgba(0, 0, 0, 0.3)', stripe: 'rgba(255, 150, 70, 0.14)', rail: '#8a7a62', railGlow: 'rgba(255, 150, 70, 0.15)', light: '255, 180, 110' },
};
DISTRICT_WORLD_POOL.push('mountain'); // 4 mundos: cada run sorteia 3 deles
ELITE_BY_STYLE.mountain = 'eldergolem';
// Golem ancião: a elite da Montanha (pedra escura azulada, muito musgo e cristal ciano; inimigos-mundos.js)
eliteVariant('eldergolem', 'stonegolem', { S: '#5e5a66', s: '#3e3a46', A: '#6e6a78', a: '#4a4654', L: '#8a86a0', M: '#5a8a4a', m: '#3a6a2a', C: '#3ff6ff', c: '#c8ffff' });
ROOM_PIECES.mountain = ['boulder', 'boulder', 'crystal', 'pine'];

// --- Peças: pedregulho, cristal e pinheiro seco ---
Object.assign(OBSTACLE_TYPES, {
    boulder: { r: 22 },
    crystal: { r: 12 },
    pine: { r: 14 },
});
const mountainDrawObstacleBase = drawObstacle;
drawObstacle = function (o) {
    if (o.kind === 'boulder') return drawBoulder(o);
    if (o.kind === 'crystal') return drawCrystal(o);
    if (o.kind === 'pine') return drawPine(o);
    return mountainDrawObstacleBase(o);
};

function drawBoulder(o) {
    shadow(o.x, o.y + 4, 26, 8);
    ctx.save();
    ctx.fillStyle = '#5e564f';
    ctx.beginPath();
    ctx.moveTo(o.x - 26, o.y); ctx.lineTo(o.x - 22, o.y - 22); ctx.lineTo(o.x - 6, o.y - 34); ctx.lineTo(o.x + 14, o.y - 30);
    ctx.lineTo(o.x + 26, o.y - 14); ctx.lineTo(o.x + 24, o.y + 2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#8a8078';
    ctx.beginPath();
    ctx.moveTo(o.x - 20, o.y - 20); ctx.lineTo(o.x - 6, o.y - 31); ctx.lineTo(o.x + 12, o.y - 27); ctx.lineTo(o.x + 4, o.y - 12); ctx.lineTo(o.x - 14, o.y - 10);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#b4aa9c';
    ctx.fillRect(o.x - 6, o.y - 29, 10, 3);
    ctx.fillStyle = '#6a8a4a'; // musgo
    ctx.fillRect(o.x - 18, o.y - 22, 9, 3);
    ctx.restore();
}

function drawCrystal(o) {
    shadow(o.x, o.y + 2, 13, 5);
    const pulse = 0.5 + 0.5 * Math.sin((district ? district.steps : 0) * 0.06 + o.x);
    ctx.save();
    const glow = ctx.createRadialGradient(o.x, o.y - 16, 2, o.x, o.y - 16, 30);
    glow.addColorStop(0, `rgba(255, 138, 42, ${0.25 + 0.2 * pulse})`);
    glow.addColorStop(1, 'rgba(255, 138, 42, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(o.x - 30, o.y - 46, 60, 60);
    const spike = (dx, h, w, c) => {
        ctx.fillStyle = c;
        ctx.beginPath(); ctx.moveTo(o.x + dx - w, o.y); ctx.lineTo(o.x + dx, o.y - h); ctx.lineTo(o.x + dx + w, o.y); ctx.closePath(); ctx.fill();
    };
    spike(-7, 22, 5, '#c85a10');
    spike(6, 26, 5, '#e06a14');
    spike(0, 36, 6, '#ff8a2a');
    ctx.fillStyle = '#ffd08a';
    ctx.fillRect(o.x - 1, o.y - 30, 2, 14);
    ctx.restore();
}

function drawPine(o) {
    shadow(o.x, o.y + 3, 16, 6);
    ctx.save();
    ctx.fillStyle = '#4a3424';
    ctx.fillRect(o.x - 3, o.y - 16, 6, 18);
    for (let k = 0; k < 3; k++) {
        const y = o.y - 14 - k * 14, w = 18 - k * 4;
        ctx.fillStyle = k % 2 ? '#3e5a34' : '#2e4a2a';
        ctx.beginPath(); ctx.moveTo(o.x - w, y); ctx.lineTo(o.x, y - 22); ctx.lineTo(o.x + w, y); ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = '#e8eef4'; // neve na ponta
    ctx.beginPath(); ctx.moveTo(o.x - 5, o.y - 50); ctx.lineTo(o.x, o.y - 58); ctx.lineTo(o.x + 5, o.y - 50); ctx.closePath(); ctx.fill();
    ctx.restore();
}

// --- Piso: rocha da montanha, lajes, cascalho, rachaduras com brasa e a borda do penhasco ---
function renderMountainFloor(g) {
    const r = seeded(77);
    const w = arena.right - arena.left, h = arena.bottom - arena.top, pad = 22;
    g.fillStyle = '#0b0908';
    g.fillRect(0, 0, g.canvas.width, g.canvas.height);
    // terra escura (os inimigos de pedra, cinza, precisam aparecer bem em cima dela)
    g.fillStyle = '#3a2c22';
    g.fillRect(arena.left - pad, arena.top - pad, w + pad * 2, h + pad * 2);
    // manchas de terra e lajes baixas, de pouco contraste
    for (let i = 0; i < 40; i++) {
        const x = arena.left + r() * w, y = arena.top + r() * h, rx = 24 + r() * 50, ry = rx * (0.35 + r() * 0.25);
        g.fillStyle = r() < 0.5 ? 'rgba(20, 12, 8, 0.25)' : 'rgba(110, 82, 60, 0.22)';
        g.beginPath(); g.ellipse(x, y, rx, ry, (r() - 0.5) * 0.6, 0, Math.PI * 2); g.fill();
    }
    // cascalho
    for (let i = 0; i < 220; i++) {
        g.fillStyle = r() < 0.6 ? 'rgba(15, 10, 6, 0.45)' : 'rgba(150, 120, 95, 0.3)';
        g.fillRect(arena.left + r() * w, arena.top + r() * h, 2 + r() * 2, 2);
    }
    // rachaduras, algumas com brasa no fundo
    for (let i = 0; i < 9; i++) {
        let x = arena.left + r() * w, y = arena.top + r() * h;
        const hot = r() < 0.4;
        g.strokeStyle = hot ? 'rgba(255, 120, 40, 0.45)' : 'rgba(10, 8, 6, 0.6)';
        g.lineWidth = hot ? 2.5 : 2;
        g.beginPath(); g.moveTo(x, y);
        for (let k = 0; k < 6; k++) { x += (r() - 0.5) * 60; y += (r() - 0.5) * 40; g.lineTo(x, y); }
        g.stroke();
    }
    // neve nos cantos
    g.fillStyle = 'rgba(232, 238, 244, 0.55)';
    for (const [cx, cy] of [[arena.left, arena.top], [arena.right, arena.top], [arena.left, arena.bottom], [arena.right, arena.bottom]]) {
        for (let k = 0; k < 6; k++) { g.beginPath(); g.ellipse(cx + (r() - 0.5) * 120, cy + (r() - 0.5) * 60, 20 + r() * 26, 8 + r() * 8, 0, 0, Math.PI * 2); g.fill(); }
    }
    // borda do penhasco
    g.save();
    g.strokeStyle = '#2a221c';
    g.lineWidth = 10;
    g.strokeRect(arena.left - pad, arena.top - pad, w + pad * 2, h + pad * 2);
    g.strokeStyle = '#8a7a62';
    g.lineWidth = 3;
    g.strokeRect(arena.left - pad + 5, arena.top - pad + 5, w + pad * 2 - 10, h + pad * 2 - 10);
    g.restore();
}

// Fundo entre as salas: um abismo escuro com picos ao longe, neblina e fagulhas
const mountainVoidBase = makeWorldVoid;
makeWorldVoid = function (worldId) {
    if (worldId !== 'mountain') return mountainVoidBase(worldId);
    const size = 512;
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d');
    const r = seeded(97);
    g.fillStyle = '#0a0807';
    g.fillRect(0, 0, size, size);
    for (let i = 0; i < 7; i++) {
        const x = r() * size, base = r() * size, hgt = 60 + r() * 90, wid = 60 + r() * 80;
        g.fillStyle = `rgba(${40 + r() * 20}, ${34 + r() * 16}, ${30 + r() * 12}, 0.8)`;
        g.beginPath(); g.moveTo(x - wid, base); g.lineTo(x, base - hgt); g.lineTo(x + wid, base); g.closePath(); g.fill();
        g.fillStyle = 'rgba(232, 238, 244, 0.25)';
        g.beginPath(); g.moveTo(x - wid * 0.2, base - hgt * 0.8); g.lineTo(x, base - hgt); g.lineTo(x + wid * 0.2, base - hgt * 0.8); g.closePath(); g.fill();
    }
    g.fillStyle = 'rgba(200, 200, 210, 0.05)';
    for (let i = 0; i < 8; i++) g.fillRect(0, r() * size, size, 10 + r() * 20);
    for (let i = 0; i < 50; i++) { g.fillStyle = `rgba(255, 140, 60, ${r() * 0.35})`; g.fillRect(r() * size, r() * size, 2, 2); }
    return c;
};

// --- Pontes: tábuas de madeira sobre o abismo, presas em lajes de pedra, com cordas, postes e lanternas ---
// A parte parada fica num canvas guardado na própria passarela; só a chama das lanternas é desenhada a cada passo.
const BRIDGE_PAD = 44, BRIDGE_POST_H = 22, BRIDGE_POST_GAP = 130, BRIDGE_STONE = 14;
const mountainDrawCorridorBase = drawCorridor;
drawCorridor = function (c, r) {
    if (district.world !== 'mountain') return mountainDrawCorridorBase(c, r);
    if (!c.bridge) c.bridge = renderRopeBridge(c, r);
    ctx.drawImage(c.bridge.canvas, r.x - BRIDGE_PAD, r.y - BRIDGE_PAD);
    const t = district.steps;
    ctx.save();
    for (const l of c.bridge.lamps) {
        const on = 0.78 + 0.22 * Math.sin(t * 0.23 + l.x * 0.1) * Math.sin(t * 0.11 + l.y * 0.1);
        const glow = ctx.createRadialGradient(l.x, l.y, 1, l.x, l.y, 40);
        glow.addColorStop(0, `rgba(255, 160, 70, ${0.42 * on})`);
        glow.addColorStop(1, 'rgba(255, 160, 70, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(l.x - 40, l.y - 40, 80, 80);
        ctx.fillStyle = `rgba(255, 210, 120, ${on})`;
        ctx.fillRect(l.x - 2, l.y - 3, 4, 5);
        ctx.fillStyle = '#fff4d0';
        ctx.fillRect(l.x - 1, l.y - 1, 2, 2);
    }
    ctx.restore();
};

function renderRopeBridge(c, r) {
    const cv = document.createElement('canvas');
    cv.width = Math.ceil(r.w) + BRIDGE_PAD * 2;
    cv.height = Math.ceil(r.h) + BRIDGE_PAD * 2;
    const g = cv.getContext('2d');
    g.translate(BRIDGE_PAD - r.x, BRIDGE_PAD - r.y);
    const rnd = seeded(Math.round(r.x * 7 + r.y * 13));
    const H = c.horizontal;
    const L = H ? r.w : r.h, W = H ? r.h : r.w;
    // u corre ao longo da ponte, v de um lado ao outro
    const rect = (u, v, du, dv) => H ? g.fillRect(r.x + u, r.y + v, du, dv) : g.fillRect(r.x + v, r.y + u, dv, du);
    const pt = (u, v) => H ? { x: r.x + u, y: r.y + v } : { x: r.x + v, y: r.y + u };

    // sombra lá embaixo, no abismo
    g.fillStyle = 'rgba(0, 0, 0, 0.42)';
    if (H) g.fillRect(r.x, r.y + 20, r.w, r.h); else g.fillRect(r.x + 14, r.y, r.w, r.h); // só para o lado: não suja o chão das salas
    // duas vigas por baixo das tábuas (aparecem entre elas)
    g.fillStyle = '#24170e';
    rect(0, 12, L, 9);
    rect(0, W - 21, L, 9);
    g.fillStyle = 'rgba(120, 80, 50, 0.35)';
    rect(0, 12, L, 2);
    rect(0, W - 21, L, 2);

    // tábuas, cada uma de um tamanho e um tom, com veios, pregos e algumas rachadas
    const woods = ['#7a5434', '#6c4a2c', '#835c3a', '#5f4026', '#74502f'];
    let u = BRIDGE_STONE + 2;
    while (u < L - BRIDGE_STONE - 6) {
        const pw = Math.min(11 + rnd() * 5, L - BRIDGE_STONE - 2 - u);
        const v0 = 4 + rnd() * 6, v1 = W - 4 - rnd() * 6;
        // a espessura da tábua aparece do lado de baixo
        g.fillStyle = '#3a2414';
        if (H) rect(u, v1, pw, 4); else rect(u + pw, v0, 3, v1 - v0);
        g.fillStyle = woods[Math.floor(rnd() * woods.length)];
        rect(u, v0, pw, v1 - v0);
        g.fillStyle = 'rgba(255, 220, 170, 0.12)';
        rect(u, v0, 2, v1 - v0);
        g.fillStyle = 'rgba(20, 10, 4, 0.22)';
        for (let k = 0; k < 2; k++) rect(u + 3 + rnd() * (pw - 6), v0 + 6 + rnd() * 30, 1, (v1 - v0) * (0.3 + rnd() * 0.4));
        if (rnd() < 0.12) { g.fillStyle = 'rgba(15, 8, 3, 0.55)'; rect(u + pw / 2 - 1, v0 + (v1 - v0) * 0.3, 2, (v1 - v0) * 0.35); }
        g.fillStyle = '#c8b89a';
        rect(u + pw / 2 - 1, 15, 2, 2);
        rect(u + pw / 2 - 1, W - 18, 2, 2);
        u += pw + 3 + rnd() * 2;
    }

    // lajes de pedra nas duas pontas, onde a ponte se prende ao penhasco
    for (const u0 of [0, L - BRIDGE_STONE]) {
        let v = 0;
        while (v < W) {
            const sw = Math.min(16 + rnd() * 14, W - v);
            g.fillStyle = '#2e2924';
            rect(u0, v, BRIDGE_STONE, sw);
            g.fillStyle = ['#6e665e', '#5e564f', '#7a7068'][Math.floor(rnd() * 3)];
            rect(u0 + 1, v + 1, BRIDGE_STONE - 2, sw - 2);
            g.fillStyle = 'rgba(255, 255, 255, 0.12)';
            rect(u0 + 1, v + 1, BRIDGE_STONE - 2, 2);
            v += sw;
        }
    }

    // postes nas pontas e ao longo da ponte, dos dois lados, com duas cordas entre eles
    const n = Math.max(1, Math.round((L - 16) / BRIDGE_POST_GAP));
    const posts = [];
    for (let i = 0; i <= n; i++) posts.push(8 + i * (L - 16) / n);
    const lamps = [];
    for (const v of [4, W - 4]) {
        // cordas: altura em cima do piso, caindo no meio de cada vão
        const rope = (top, sag, color, width) => {
            g.strokeStyle = color;
            g.lineWidth = width;
            g.beginPath();
            for (let i = 0; i < n; i++) {
                const a = posts[i], b = posts[i + 1];
                for (let s = 0; s <= 1.0001; s += 0.05) {
                    const p = pt(a + (b - a) * s, v);
                    const y = p.y - (top - sag * 4 * s * (1 - s));
                    if (s === 0) g.moveTo(p.x, y); else g.lineTo(p.x, y);
                }
            }
            g.stroke();
        };
        // amarras: da corda de cima até o piso
        g.strokeStyle = 'rgba(150, 115, 75, 0.7)';
        g.lineWidth = 1;
        g.beginPath();
        for (let i = 0; i < n; i++) {
            const a = posts[i], b = posts[i + 1];
            for (let s = 0.08; s < 0.95; s += 18 / (b - a)) {
                const p = pt(a + (b - a) * s, v);
                g.moveTo(p.x, p.y);
                g.lineTo(p.x, p.y - (BRIDGE_POST_H - 3 - 12 * 4 * s * (1 - s)));
            }
        }
        g.stroke();
        rope(BRIDGE_POST_H * 0.45, 5, '#4a3220', 3);
        rope(BRIDGE_POST_H * 0.45, 5, '#a8865a', 1.5);
        rope(BRIDGE_POST_H - 3, 12, '#4a3220', 3.5);
        rope(BRIDGE_POST_H - 3, 12, '#c09a68', 2);
        for (let i = 0; i <= n; i++) {
            const p = pt(posts[i], v);
            g.fillStyle = 'rgba(0, 0, 0, 0.35)';
            g.beginPath(); g.ellipse(p.x + 2, p.y + 2, 6, 3, 0, 0, Math.PI * 2); g.fill();
            g.fillStyle = '#3e2818';
            g.fillRect(p.x - 4, p.y - BRIDGE_POST_H, 8, BRIDGE_POST_H + 2);
            g.fillStyle = '#5e4028';
            g.fillRect(p.x - 4, p.y - BRIDGE_POST_H, 3, BRIDGE_POST_H + 2);
            g.fillStyle = '#7a5838';
            g.fillRect(p.x - 4, p.y - BRIDGE_POST_H - 2, 8, 3);
            g.fillStyle = '#c8a878'; // corda enrolada no poste
            g.fillRect(p.x - 4, p.y - BRIDGE_POST_H + 4, 8, 2);
            g.fillRect(p.x - 4, p.y - BRIDGE_POST_H * 0.45 - 1, 8, 2);
            // lanterna pendurada nos postes das pontas
            if (i === 0 || i === n) {
                const lx = p.x + (H ? (i === 0 ? 7 : -7) : (v < W / 2 ? -7 : 7)), ly = p.y - BRIDGE_POST_H + 2;
                g.strokeStyle = '#2a2018';
                g.lineWidth = 1.5;
                g.beginPath(); g.moveTo(p.x, p.y - BRIDGE_POST_H + 1); g.lineTo(lx, p.y - BRIDGE_POST_H + 1); g.lineTo(lx, ly - 3); g.stroke();
                g.fillStyle = '#2a2018';
                g.fillRect(lx - 4, ly - 3, 8, 10);
                g.fillStyle = '#5a4a3a';
                g.fillRect(lx - 5, ly - 4, 10, 2);
                g.fillRect(lx - 5, ly + 6, 10, 2);
                lamps.push({ x: lx, y: ly + 2 });
            }
        }
    }
    return { canvas: cv, lamps };
}

// =====================================================================
// Inimigos de pedra
// =====================================================================
Object.assign(ENEMY_TYPES, {
    // Golem: lento e duro; ao cair, racha em dois Seixos
    stonegolem: { name: 'Golem de pedra', hp: 120, damage: 12, speed: 1.4, radius: 17, height: 62, reach: 28, windup: 26, cooldown: 70, push: 5 },
    // Seixo: pequeno e rápido, dá cabeçada
    rockling: { name: 'Seixo', hp: 32, damage: 6, speed: 2.9, radius: 10, height: 30, reach: 16, windup: 14, cooldown: 42, push: 2, lunge: 5 },
});
const GOLEM_SPLIT = 2;          // Seixos que saem do Golem quebrado
const GOLEM_SPLIT_MAX_MOBS = 16; // com a sala cheia, ele só quebra (sem soltar Seixos)

const mountainOnKillBase = districtOnKill;
districtOnKill = function (mob, killer) {
    mountainOnKillBase(mob, killer);
    const d = district;
    if (!d || mob.characterType !== 'stonegolem' || d.phase !== 'fight') return;
    for (let i = 0; i < 10; i++) particles.push(new Particle(mob.x + (Math.random() - 0.5) * 30, mob.y - 20, '#8a8078', 0, { x: (Math.random() - 0.5) * 4, y: -1 - Math.random() * 3 }));
    if (fighters.filter(f => f.isMob && alive(f)).length >= GOLEM_SPLIT_MAX_MOBS) return;
    for (let i = 0; i < GOLEM_SPLIT; i++) {
        const a = Math.random() * Math.PI * 2;
        const rock = new DistrictEnemy('rockling', mob.x + Math.cos(a) * 16, mob.y + Math.sin(a) * 10, d.scale);
        rock.spawnTimer = 4;
        rock.push({ x: Math.cos(a), y: Math.sin(a) * 0.6 }, 5);
        fighters.push(rock);
    }
};

// =====================================================================
// Colosso da Montanha: o chefe
// =====================================================================
// Um pedaço da montanha que acordou, preso na parede de cima da sala, com dois braços enormes de rocha. Não anda.
// Terremoto: ergue os braços e bate no chão; o chão racha em vários pontos (sempre embaixo de cada jogador) e,
// 2 s depois, quebra: quem ainda estiver em cima leva dano. Soco: um braço se estica e cai num círculo marcado;
// em volta do impacto o chão também racha. Fenda: uma fileira de rachaduras corre dele até o jogador. Com metade
// da vida, os terremotos têm mais rachaduras e soltam Seixos.
ELITE_TYPES.colossus = { name: 'Colosso da Montanha', hp: 1500, damage: 14, speed: 0, radius: 66, height: 190, windup: 30, cooldown: 60, push: 0 };
const QUAKE_WINDUP = 50, QUAKE_DELAY = 120, QUAKE_RANDOM = 5, QUAKE_RANDOM_RAGE = 8, QUAKE_DAMAGE = 22, QUAKE_RUBBLE = 70;
const COLOSSUS_SLAM_T = 60, COLOSSUS_SLAM_RADIUS = 85, COLOSSUS_SLAM_DAMAGE = 26, COLOSSUS_SLAM_CRACKS = 3;
const FISSURE_WINDUP = 30, FISSURE_STEP = 58, FISSURE_RADIUS = 44, FISSURE_DELAY = 50, FISSURE_GAP = 7;
const COLOSSUS_MAX_ROCKS = 4;

class Colossus extends DistrictBoss {
    constructor(kind, x, y, scale, humans) {
        super(kind, x, y, scale, humans);
        // Preso na parede de cima da sala, no meio
        const room = district.current;
        this.homeX = room.cx;
        this.homeY = room.y0 + 150; // o pico (250 px acima) ainda cabe na tela
        this.x = this.homeX;
        this.y = this.homeY;
        this.spawnTimer = 70; // sai da parede, tremendo
        this.skillCd = 80;
        this.lastSkill = null;
        this.shake = 0;
        // Punhos (posição atual): parados ao lado do corpo
        this.fists = [-1, 1].map(side => ({ side, x: this.x + side * 175, y: this.y + 10, hold: 0 }));
    }

    get chestY() { return this.y - this.z - 95; }
    push() { } // é a montanha: nada empurra
    think() { } // não anda nem golpeia: só os golpes especiais

    update() {
        super.update();
        this.x = this.homeX; this.y = this.homeY; this.z = 0;
        this.kbx = 0; this.kby = 0;
        if (this.shake > 0) this.shake--;
        this.moveFists();
    }

    // Para onde cada punho vai, conforme o golpe em andamento
    fistGoal(f) {
        const s = this.skill;
        const rest = { x: this.x + f.side * 175, y: this.y + 10 };
        const up = { x: this.x + f.side * 150, y: this.y - 210 };
        if (f.hold > 0) return { x: f.x, y: f.y };
        if (!s || this.isDead) return rest;
        if (s.kind === 'quake') return s.t > 6 ? up : rest;
        if (s.kind === 'slam' && s.side === f.side) {
            if (s.t > 10) return { x: (up.x + s.at.x) / 2, y: up.y };
            return s.at;
        }
        if (s.kind === 'fissure') return { x: this.x + f.side * 120, y: this.y - 120 };
        return rest;
    }

    moveFists() {
        for (const f of this.fists) {
            if (f.hold > 0) { f.hold--; continue; }
            const goal = this.fistGoal(f);
            const fast = this.skill && ((this.skill.kind === 'slam' && this.skill.t <= 10) || (this.skill.kind === 'quake' && this.skill.t <= 6));
            const k = fast ? 0.5 : 0.12;
            f.x += (goal.x - f.x) * k;
            f.y += (goal.y - f.y) * k;
        }
    }

    startSkill(target) {
        const options = ['quake', 'quake', 'slam', 'slam', 'fissure'].filter(k => k !== this.lastSkill || k === 'slam');
        const kind = options[Math.floor(Math.random() * options.length)];
        this.lastSkill = kind;
        if (kind === 'quake') {
            this.skill = { kind, t: QUAKE_WINDUP };
            floatingTexts.push(new FloatingText(this.x, this.y - this.height - 10, 'TERREMOTO!', '#ffb347'));
            sfx.play('boss_roar');
        } else if (kind === 'slam') {
            const side = target.x < this.x ? -1 : 1;
            this.skill = { kind, t: COLOSSUS_SLAM_T, side, at: this.slamSpot(target) };
        } else {
            this.skill = { kind, t: FISSURE_WINDUP, dir: directionTo(this, target) };
            sfx.play('boss_roar');
        }
        return true;
    }

    // O soco não vai além da sala nem em cima do próprio corpo
    slamSpot(target) {
        return {
            x: Math.max(arena.left + 40, Math.min(arena.right - 40, target.x)),
            y: Math.max(this.y + 90, Math.min(arena.bottom - 30, target.y)),
        };
    }

    runSkill(target) {
        const s = this.skill;
        s.t--;
        if (s.kind === 'quake') {
            this.shake = 4;
            if (s.t % 10 === 0) screenShake = Math.max(screenShake, 3);
            if (s.t > 0) return;
            this.quake();
            this.endSkill(170);
        } else if (s.kind === 'slam') {
            if (s.t > 22) s.at = this.slamSpot(target); // mira até pouco antes de descer
            if (s.t > 0) return;
            for (const p of this.playersNear(s.at.x, s.at.y, COLOSSUS_SLAM_RADIUS)) this.hitPlayer(p, COLOSSUS_SLAM_DAMAGE * this.damageScale(), directionTo(s.at, p), 9);
            const fist = this.fists.find(f => f.side === s.side);
            fist.x = s.at.x; fist.y = s.at.y; fist.hold = 30;
            screenShake = Math.max(screenShake, 10);
            sfx.play('boss_slam');
            rubbleBurst(s.at.x, s.at.y, 18);
            const n = COLOSSUS_SLAM_CRACKS + (this.rage() ? 2 : 0);
            for (let i = 0; i < n; i++) {
                const a = (i / n) * Math.PI * 2 + Math.random() * 0.5;
                addQuakeCrack(s.at.x + Math.cos(a) * 120, s.at.y + Math.sin(a) * 60, 50, 90, this);
            }
            this.endSkill(100);
        } else if (s.kind === 'fissure') {
            s.dir = directionTo(this, target);
            this.shake = 2;
            if (s.t > 0) return;
            // uma fileira de rachaduras do pé dele até a parede, na direção do jogador
            let x = this.x + s.dir.x * 90, y = this.y + Math.max(60, s.dir.y * 90), i = 0;
            while (x > arena.left && x < arena.right && y > arena.top && y < arena.bottom && i < 14) {
                addQuakeCrack(x, y, FISSURE_RADIUS, FISSURE_DELAY + i * FISSURE_GAP, this);
                x += s.dir.x * FISSURE_STEP; y += s.dir.y * FISSURE_STEP; i++;
            }
            screenShake = Math.max(screenShake, 6);
            sfx.play('boss_slam');
            this.endSkill(130);
        } else super.runSkill(target);
    }

    // Os dois punhos batem no chão: rachaduras embaixo de cada jogador e espalhadas pela sala
    quake() {
        screenShake = Math.max(screenShake, 12);
        sfx.play('boss_slam');
        for (const f of this.fists) { f.x = this.x + f.side * 175; f.y = this.y + 10; f.hold = 14; rubbleBurst(f.x, f.y, 10); }
        for (const p of fighters) {
            if (p.isMob || !alive(p)) continue;
            addQuakeCrack(p.x + (Math.random() - 0.5) * 20, p.y + (Math.random() - 0.5) * 10, 60 + Math.random() * 15, QUAKE_DELAY, this);
        }
        const n = this.rage() ? QUAKE_RANDOM_RAGE : QUAKE_RANDOM;
        for (let i = 0; i < n; i++) {
            addQuakeCrack(arena.left + 60 + Math.random() * (arena.right - arena.left - 120), Math.max(this.y + 110, arena.top + 60) + Math.random() * (arena.bottom - Math.max(this.y + 110, arena.top + 60) - 40),
                55 + Math.random() * 20, QUAKE_DELAY + Math.floor(Math.random() * 30), this);
        }
        // Na fúria, caem Seixos do teto
        if (this.rage()) {
            const rocks = fighters.filter(f => f.characterType === 'rockling' && alive(f)).length;
            for (let i = rocks; i < Math.min(COLOSSUS_MAX_ROCKS, rocks + 2); i++) {
                const rock = new DistrictEnemy('rockling', arena.left + 80 + Math.random() * (arena.right - arena.left - 160), this.y + 160 + Math.random() * 150, district.scale);
                rock.spawnTimer = 10;
                fighters.push(rock);
            }
        }
    }

    drawWarnings() {
        const s = this.skill;
        if (!s || this.isDead || s.kind !== 'slam') return;
        const k = 1 - s.t / COLOSSUS_SLAM_T;
        ctx.save();
        ctx.fillStyle = 'rgba(255, 40, 60, 0.12)';
        ctx.strokeStyle = 'rgba(255, 59, 107, 0.85)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(s.at.x, s.at.y, COLOSSUS_SLAM_RADIUS, COLOSSUS_SLAM_RADIUS * 0.45, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = 'rgba(255, 59, 107, 0.35)';
        ctx.beginPath(); ctx.ellipse(s.at.x, s.at.y, COLOSSUS_SLAM_RADIUS * k, COLOSSUS_SLAM_RADIUS * 0.45 * k, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    }

    draw() {
        if (this.isDead) { this.drawDefeat(); return; }
        const rising = this.spawnTimer > 0 && !this.isDead ? this.spawnTimer / 70 : 0;
        const jitter = this.shake > 0 || rising > 0 ? (Math.random() - 0.5) * 6 : 0;
        ctx.save();
        if (rising > 0) {
            // saindo da parede: sobe do chão, tremendo
            ctx.beginPath(); ctx.rect(this.x - 400, this.y - 600, 800, 612); ctx.clip();
            ctx.translate(0, rising * 220);
        }
        if (this.hitFlash > 0 && this.hitFlash % 4 < 2) ctx.filter = 'brightness(2.2) saturate(0.4)';
        drawColossusBody(this.x + jitter, this.y, this.rage(), district.steps, this.fists, this);
        ctx.restore();
    }

    drawDefeat() {
        if (this.deathTimer <= 0) return;
        const k = 1 - this.deathTimer / DEATH_DURATION;
        ctx.save();
        ctx.globalAlpha = Math.min(1, this.deathTimer / 20);
        ctx.beginPath(); ctx.rect(this.x - 400, this.y - 600, 800, 612); ctx.clip();
        ctx.translate((Math.random() - 0.5) * 6, k * 240); // afunda no chão, desmoronando
        ctx.filter = 'grayscale(0.7) brightness(0.8)';
        drawColossusBody(this.x, this.y, false, 0, this.fists.map(f => ({ ...f, x: this.x + f.side * 175, y: this.y + 10 })), this);
        ctx.restore();
        if (Math.random() < 0.5) rubbleBurst(this.x + (Math.random() - 0.5) * 260, this.y + 6, 2);
    }
}

// Desenho do Colosso: o pico de pedra com neve, a cara de brasa e os dois braços (ombro, cotovelo e punho)
function drawColossusBody(x, y, rage, t, fists, boss) {
    const glow = 0.5 + 0.5 * Math.sin(t * (rage ? 0.25 : 0.08));
    // sombra
    ctx.fillStyle = 'rgba(5, 0, 10, 0.45)';
    ctx.beginPath(); ctx.ellipse(x, y + 6, 170, 26, 0, 0, Math.PI * 2); ctx.fill();
    // braço (atrás do corpo só o que for para cima)
    const drawArm = f => {
        const sx = x + f.side * 105, sy = y - 120;
        const ex = (sx + f.x) / 2 + f.side * 40, ey = Math.min(sy, f.y) - 30; // cotovelo para fora
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = '#1a1410';
        ctx.lineWidth = 46;
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.lineTo(f.x, f.y - 26); ctx.stroke();
        ctx.strokeStyle = '#6e655c';
        ctx.lineWidth = 38;
        ctx.stroke();
        ctx.strokeStyle = '#8a8078';
        ctx.lineWidth = 18;
        ctx.beginPath(); ctx.moveTo(sx, sy - 6); ctx.lineTo(ex, ey - 6); ctx.lineTo(f.x, f.y - 32); ctx.stroke();
        // juntas de brasa
        ctx.fillStyle = `rgba(255, 138, 42, ${0.5 + 0.4 * glow})`;
        ctx.beginPath(); ctx.arc(ex, ey, 7, 0, Math.PI * 2); ctx.fill();
        // punho
        ctx.fillStyle = '#1a1410';
        ctx.beginPath(); ctx.ellipse(f.x, f.y - 26, 36, 32, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#7a7068';
        ctx.beginPath(); ctx.ellipse(f.x, f.y - 26, 32, 28, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#9a9086';
        ctx.beginPath(); ctx.ellipse(f.x - 6, f.y - 34, 20, 14, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#3e3833';
        ctx.lineWidth = 3;
        for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(f.x + k * 11, f.y - 50); ctx.lineTo(f.x + k * 11, f.y - 36); ctx.stroke(); }
    };
    // corpo: o pico
    ctx.fillStyle = '#1a1410';
    ctx.beginPath();
    ctx.moveTo(x - 160, y + 8); ctx.lineTo(x - 120, y - 110); ctx.lineTo(x - 60, y - 190); ctx.lineTo(x - 20, y - 250);
    ctx.lineTo(x + 30, y - 236); ctx.lineTo(x + 70, y - 180); ctx.lineTo(x + 125, y - 100); ctx.lineTo(x + 162, y + 8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#5e564f';
    ctx.beginPath();
    ctx.moveTo(x - 152, y + 4); ctx.lineTo(x - 114, y - 108); ctx.lineTo(x - 56, y - 186); ctx.lineTo(x - 18, y - 242);
    ctx.lineTo(x + 28, y - 228); ctx.lineTo(x + 66, y - 176); ctx.lineTo(x + 118, y - 98); ctx.lineTo(x + 154, y + 4); ctx.closePath(); ctx.fill();
    // face iluminada (lado esquerdo mais claro)
    ctx.fillStyle = '#8a8078';
    ctx.beginPath();
    ctx.moveTo(x - 140, y); ctx.lineTo(x - 104, y - 104); ctx.lineTo(x - 50, y - 178); ctx.lineTo(x - 18, y - 236); ctx.lineTo(x - 6, y - 150); ctx.lineTo(x - 30, y - 40); ctx.lineTo(x - 60, y);
    ctx.closePath(); ctx.fill();
    // neve no pico
    ctx.fillStyle = '#e8eef4';
    ctx.beginPath();
    ctx.moveTo(x - 50, y - 186); ctx.lineTo(x - 18, y - 242); ctx.lineTo(x + 28, y - 228); ctx.lineTo(x + 50, y - 200);
    ctx.lineTo(x + 30, y - 190); ctx.lineTo(x + 12, y - 204); ctx.lineTo(x - 10, y - 184); ctx.lineTo(x - 30, y - 196); ctx.closePath(); ctx.fill();
    // musgo e pinheiros nas encostas
    ctx.fillStyle = '#4a6a32';
    ctx.fillRect(x - 130, y - 70, 26, 6); ctx.fillRect(x + 92, y - 58, 30, 6); ctx.fillRect(x - 96, y - 132, 18, 5);
    // veios de brasa
    ctx.strokeStyle = `rgba(255, 138, 42, ${(rage ? 0.6 : 0.35) + 0.35 * glow})`;
    ctx.lineWidth = rage ? 4 : 3;
    ctx.beginPath(); ctx.moveTo(x - 70, y - 20); ctx.lineTo(x - 52, y - 54); ctx.lineTo(x - 64, y - 80); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 60, y - 10); ctx.lineTo(x + 44, y - 46); ctx.lineTo(x + 58, y - 70); ctx.stroke();
    // cara: sobrancelha de pedra, olhos de cristal e a boca rachada
    ctx.fillStyle = '#3e3833';
    ctx.beginPath(); ctx.moveTo(x - 64, y - 142); ctx.lineTo(x - 4, y - 128); ctx.lineTo(x + 56, y - 142); ctx.lineTo(x + 52, y - 130); ctx.lineTo(x - 4, y - 118); ctx.lineTo(x - 60, y - 130); ctx.closePath(); ctx.fill();
    for (const ex of [x - 34, x + 26]) {
        const eg = ctx.createRadialGradient(ex, y - 112, 1, ex, y - 112, 22);
        eg.addColorStop(0, `rgba(255, 200, 120, ${0.8 + 0.2 * glow})`);
        eg.addColorStop(1, 'rgba(255, 120, 40, 0)');
        ctx.fillStyle = eg;
        ctx.fillRect(ex - 22, y - 134, 44, 44);
        ctx.fillStyle = rage ? '#ff3b3b' : '#ff8a2a';
        ctx.beginPath(); ctx.moveTo(ex - 12, y - 112); ctx.lineTo(ex, y - 120); ctx.lineTo(ex + 12, y - 112); ctx.lineTo(ex, y - 106); ctx.closePath(); ctx.fill();
    }
    const open = boss && boss.skill && (boss.skill.kind === 'quake' || boss.skill.kind === 'fissure') ? 10 : 3;
    ctx.fillStyle = '#140e0a';
    ctx.beginPath(); ctx.moveTo(x - 40, y - 76); ctx.lineTo(x - 14, y - 72 - open * 0.3); ctx.lineTo(x + 10, y - 78); ctx.lineTo(x + 34, y - 74);
    ctx.lineTo(x + 30, y - 74 + open); ctx.lineTo(x, y - 68 + open); ctx.lineTo(x - 34, y - 72 + open); ctx.closePath(); ctx.fill();
    if (open > 3) { ctx.fillStyle = `rgba(255, 120, 40, ${0.5 + 0.4 * glow})`; ctx.fillRect(x - 20, y - 72, 40, open * 0.5); }
    // braços na frente do corpo
    for (const f of fists) drawArm(f);
}

// O desenho "parado" do Colosso para os efeitos da pixelfx que contornam o corpo (raio do Spark, etc.)
characterArt.colossus = (g, x, y, width, height) => {
    g.fillStyle = '#6e655c';
    g.beginPath(); g.moveTo(x - width * 0.4, y + height); g.lineTo(x + width / 2, y + height * 0.05); g.lineTo(x + width * 1.4, y + height); g.closePath(); g.fill();
};

const mountainMakeBossBase = makeDistrictBoss;
makeDistrictBoss = function (kind, x, y, scale, humans) {
    if (kind === 'colossus') return new Colossus(kind, x, y, scale, humans);
    return mountainMakeBossBase(kind, x, y, scale, humans);
};

// =====================================================================
// Rachaduras do terremoto
// =====================================================================
// Cada uma racha aos poucos (as linhas crescem e o chão treme) e, no fim do tempo, quebra: quem estiver em cima
// leva dano e é jogado para fora. Depois fica um buraco de entulho por um tempo (só enfeite).
function addQuakeCrack(x, y, r, delay, source) {
    const d = district;
    if (!d) return;
    x = Math.max(arena.left + 20, Math.min(arena.right - 20, x));
    y = Math.max(arena.top + 20, Math.min(arena.bottom - 20, y));
    d.quakes = d.quakes || [];
    const lines = [];
    for (let k = 0; k < 7; k++) {
        const a = (k / 7) * Math.PI * 2 + Math.random() * 0.6, pts = [[0, 0]];
        let px = 0, py = 0;
        for (let j = 1; j <= 3; j++) { px += Math.cos(a + (Math.random() - 0.5) * 0.8) * r / 3; py += Math.sin(a + (Math.random() - 0.5) * 0.8) * r / 3 * 0.5; pts.push([px, py]); }
        lines.push(pts);
    }
    d.quakes.push({ x, y, r, t: delay, max: delay, rubble: 0, lines, source, damage: QUAKE_DAMAGE });
}

function rubbleBurst(x, y, n) {
    for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, sp = 1 + Math.random() * 4;
        particles.push(new Particle(x + Math.cos(a) * 10, y - 6, Math.random() < 0.5 ? '#8a8078' : '#5e564f', 0, { x: Math.cos(a) * sp, y: -1.5 - Math.random() * 3 }));
    }
}

function updateQuakes() {
    const d = district;
    if (!d.quakes || !d.quakes.length) return;
    let breaks = 0;
    for (const q of d.quakes) {
        if (q.rubble > 0) { q.rubble--; continue; }
        if (--q.t > 0) continue;
        // quebrou
        breaks++;
        q.rubble = QUAKE_RUBBLE;
        const boss = q.source && alive(q.source) ? q.source : null;
        for (const p of fighters) {
            if (p.isMob || !alive(p)) continue;
            const dx = (p.x - q.x) / q.r, dy = (p.y - q.y) / (q.r * 0.5);
            if (dx * dx + dy * dy > 1) continue;
            const defended = p.takeDamage(Math.round(q.damage * (boss ? boss.damageScale() : 1)), { sound: 'hit_heavy' }, boss);
            if (!defended) p.push(normalize(p.x - q.x || 1, p.y - q.y), 7);
        }
        rubbleBurst(q.x, q.y, 8);
    }
    if (breaks) { screenShake = Math.max(screenShake, 5); sfx.play('boss_slam'); }
    // enquanto alguma está rachando, o chão treme de leve
    if (d.quakes.some(q => q.rubble <= 0 && q.t < 40) && d.steps % 8 === 0) screenShake = Math.max(screenShake, 2);
    d.quakes = d.quakes.filter(q => q.t > 0 || q.rubble > 0);
}

function drawQuakes() {
    const d = district;
    for (const q of d.quakes || []) {
        ctx.save();
        ctx.translate(q.x, q.y);
        if (q.rubble > 0) {
            // buraco de entulho, sumindo
            ctx.globalAlpha = Math.min(1, q.rubble / 30);
            ctx.fillStyle = 'rgba(20, 14, 10, 0.75)';
            ctx.beginPath(); ctx.ellipse(0, 0, q.r * 0.85, q.r * 0.42, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#5e564f';
            for (let k = 0; k < 6; k++) { const a = k * 1.1; ctx.fillRect(Math.cos(a) * q.r * 0.5 - 4, Math.sin(a) * q.r * 0.22 - 3, 8, 6); }
            ctx.restore();
            continue;
        }
        const k = 1 - q.t / q.max; // 0 = começou a rachar, 1 = vai quebrar
        // área que vai quebrar
        ctx.fillStyle = `rgba(255, 90, 40, ${0.06 + 0.16 * k})`;
        ctx.strokeStyle = `rgba(255, 120, 50, ${0.35 + 0.5 * k})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.ellipse(0, 0, q.r, q.r * 0.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // rachaduras crescendo (a ponta brilha de brasa no fim)
        const grow = Math.min(1, k * 1.3);
        const shake = k > 0.75 ? (Math.random() - 0.5) * 2 : 0;
        ctx.strokeStyle = k > 0.75 ? '#ffb347' : '#140e0a';
        ctx.lineWidth = 2 + k * 2;
        for (const pts of q.lines) {
            ctx.beginPath();
            ctx.moveTo(shake, 0);
            const n = Math.max(1, Math.ceil(grow * (pts.length - 1)));
            for (let j = 1; j <= n; j++) ctx.lineTo(pts[j][0] * Math.min(1, grow * 1.1) + shake, pts[j][1] * Math.min(1, grow * 1.1));
            ctx.stroke();
        }
        ctx.restore();
    }
}

// Liga as rachaduras nos perigos dos chefes (e limpa quando o chefe cai)
const mountainUpdateHazardsBase = updateBossHazards;
updateBossHazards = function () {
    mountainUpdateHazardsBase();
    updateQuakes();
};
const mountainDrawHazardsBase = drawBossHazards;
drawBossHazards = function () {
    drawQuakes();
    mountainDrawHazardsBase();
};
const mountainEliteDownBase = onEliteDown;
onEliteDown = function (e) {
    mountainEliteDownBase(e);
    if (e.isDistrictBoss && district) district.quakes = (district.quakes || []).filter(q => q.rubble > 0); // as que ainda iam quebrar somem
};
