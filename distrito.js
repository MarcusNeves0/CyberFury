// --- Distrito Zero (etapas 1 e 2) ---
// Modo hack and slash cooperativo (o plano completo está em distrito-zero.md).
// Cada andar é gerado na hora: salas da Neon City numa grade, ligadas por passarelas neon suspensas sobre a
// cidade. Ao entrar numa sala ainda não limpa, as barreiras fecham e vêm as ondas de Zumbis e Mini-Robôs
// (inimigos.js); limpou, elas abrem e o grupo segue pelas passarelas. A câmera segue o meio do grupo (e enquadra
// a sala inteira durante a luta); quem fica muito para trás é puxado. A sala mais distante é a final: limpou,
// abre o portal para o próximo andar. Defesa vira dash, e a mira dá prioridade a quem está à frente.
// A partida acaba quando todos os jogadores caem.

// Dash (no lugar da defesa, só neste modo)
const DASH_STEPS = 9;          // passos que o dash dura
const DASH_SPEED = 13;         // pixels por passo (~120 px no total)
const DASH_INVULN = 14;        // passos invencível
const DASH_CHARGES = 2;
const DASH_RECHARGE = 55;      // passos para recarregar uma carga
// Ondas
const ROOM_INTRO = 50;         // respiro entre fechar as barreiras e a primeira onda
const ROOM_SPAWN_WARN = 45;    // aviso no chão antes de cada inimigo aparecer
const ROOM_SPAWN_MIN_DIST = 230; // inimigo não nasce colado em ninguém
const ROOM_WAVES = 2;          // ondas por sala
const ROOM_ENEMIES = 15;       // inimigos por sala (jogando sozinho), divididos ao acaso entre as ondas
// A onda chega em grupos (de cantos diferentes da sala), um depois do outro, em vez de todo mundo junto
const WAVE_GROUP_MIN = 3, WAVE_GROUP_MAX = 4;
const WAVE_GROUP_ALIVE = 3;    // o próximo grupo só vem com no máximo tantos inimigos de pé...
const WAVE_GROUP_MAX_WAIT = 600; // ...ou depois de 10 s, para a sala não travar
const WAVE_NEXT_AT = 0.1;      // a próxima onda só vem com a atual quase limpa (10% de pé)
// Cápsulas de vida que os inimigos soltam
const CAPSULE_CHANCE = 0.07;   // chance por inimigo derrotado
const CAPSULE_PITY = 15;       // depois de tantos abates sem cápsula, a próxima cai com certeza
const CAPSULE_HEAL = 0.08;     // cura 8% da vida máxima
const CAPSULE_LIFE = 600;      // some depois de 10 s (pisca nos últimos 2)
const CAPSULE_MAGNET = 110;    // jogador a essa distância puxa a cápsula
const ROOM_CLEAR_HEAL = 0.2;   // limpar a sala cura 20% da vida
const ROOM_REVIVE_HEALTH = 0.3; // quem caiu volta quando a sala é limpa, com 30%
const ROOM_KILL_ENERGY = 10;   // energia da ultimate por inimigo derrotado (antes do corte abaixo)
// Ritmo próprio deste modo (sem mexer no PvP): com dezenas de inimigos, golpe acertando o tempo todo enchia a
// ultimate a cada 2-7 s. Aqui toda energia ganha (regeneração, golpes, abates) vale só 30%; e os golpes saem
// ~30% mais rápido (as cartas de cibernética vão poder somar mais por cima).
const DISTRICT_ENERGY_RATE = 0.3;
const DISTRICT_ATTACK_SPEED = 0.75; // recarga do golpe multiplicada por isto
const ELITE_HP_GROWTH = 0.03; // vida a mais das elites e chefes a cada andar (os comuns crescem 0.15)
// Andar
const FLOOR_COLS = 4, FLOOR_ROWS = 3; // grade onde as salas são sorteadas
// Área andável de cada sala (o mesmo papel da arena): pequena, média ou grande
const ROOM_SIZES = { small: { w: 760, h: 440 }, medium: { w: 900, h: 520 }, large: { w: 1060, h: 580 } };
const ROOM_WALL = 22;                 // mureta em volta da sala (desenhada pelo piso)
const CELL_X = 1060 + 340, CELL_Y = 580 + 300; // casa da grade: cabe a sala grande + passarela
// A run: 15 andares, 5 em cada mundo (3 sorteados entre todos, em ordem sorteada). O mundo só troca
// depois do chefe: os andares 5, 10 e 15 terminam na sala do chefe; nos outros, a última sala é uma luta mais dura
// que abre o portal. Derrotar o chefe do andar 15 ganha o distrito. Os vendedores ficam na sala inicial de todo
// andar (vendedores.js).
const DISTRICT_FLOORS = 15;
const FLOORS_PER_WORLD = 5;
const FLOOR_ROOMS_MIN = 5, FLOOR_ROOMS_MAX = 9; // salas do andar (todas, contando início e final), sorteado
const isBossFloor = n => n % FLOORS_PER_WORLD === 0;
// Salas do andar: início (vendedores), a final (chefe ou saída) e as de luta
const floorRoomCount = () => FLOOR_ROOMS_MIN + Math.floor(Math.random() * (FLOOR_ROOMS_MAX - FLOOR_ROOMS_MIN + 1));
// Elite: no 2º e no 4º andar de cada mundo (no lugar de uma das salas de luta)
const floorHasElite = n => n % FLOORS_PER_WORLD === 2 || n % FLOORS_PER_WORLD === 4;
const FLOOR_EXTRA_LINKS = 0.55;       // chance de passagem extra entre duas salas vizinhas
const FLOOR_MARGIN = 260;             // vazio em volta do andar
const CORRIDOR_HALF = 74;             // meia largura da passarela
const CORRIDOR_WALK = CORRIDOR_HALF - FIGHTER_RADIUS - 4; // até onde o centro do lutador vai, de lado
const ROOM_ENTER_INSET = 50;          // entrou mesmo na sala (não só na boca da passarela)
const PULL_DIST = 820;                // mais longe que isto do líder do grupo: é puxado até ele
const ROOM_FADE = 24;                 // passos escurecendo/clareando ao trocar de andar
const CAMERA_LIFT = 40;               // a câmera desce um pouco: o placar fica em cima da sala

let district = null;

// --- Começo ---
// Só os humanos entram (no time 0); os inimigos chegam em ondas
function createDistrictFighters() {
    fighters = [];
    activePlayers().forEach((player, i) => {
        const char = CHARACTERS.find(c => c.id === match.picks[i]);
        const f = new Fighter(0, 0, char.name, char.id, 0, player);
        attachInput(f, player);
        f.dashCharges = DASH_CHARGES;
        f.dashRecharge = 0;
        f.dashInvuln = 0;
        f.dash = null;
        fighters.push(f);
    });
    createPets(); // cada jogador com o pet que escolheu (pets.js)
}

function startDistrict() {
    district = {
        floor: 0, kills: 0, cleared: 0, steps: 0, fade: 0, fadeDir: 0,
        bar: null, barText: '', spawns: [], cam: null, voidPattern: null,
        worldOrder: districtWorldOrder(), // o mundo de cada 5 andares
    };
    district.bar = makeEl('div', 'training-bar district-bar', document.getElementById('game-container'));
    startFloor(1);
}

// Ordem dos mundos da run: sorteada; o mapa inicial escolhido na tela de teste (mundos.js) vem primeiro
function districtWorldOrder() {
    const order = [...DISTRICT_WORLD_POOL].sort(() => Math.random() - 0.5);
    const first = match.startWorld;
    return first && DISTRICT_WORLDS[first] ? [first, ...order.filter(w => w !== first)] : order;
}

function resetDistrict() {
    district = null;
    resetPets();
    resetVendors();
}

// --- Geração do andar ---
// Cresce a partir da sala inicial, sempre ligando a sala nova a uma vizinha que já existe (árvore), e às vezes
// fecha um ciclo. A sala final é a mais distante (em passarelas) da inicial.
function generateFloor(count, floorN = 1, worldId = 'neon') {
    const key = (x, y) => `${x},${y}`;
    const start = { gx: Math.floor(Math.random() * FLOOR_COLS), gy: Math.floor(Math.random() * FLOOR_ROWS) };
    const cells = new Map([[key(start.gx, start.gy), start]]);
    const rooms = [start];
    const links = [];
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    let guard = 0;
    while (rooms.length < count && guard++ < 500) {
        const from = rooms[Math.floor(Math.random() * rooms.length)];
        const [dx, dy] = dirs[Math.floor(Math.random() * 4)];
        const gx = from.gx + dx, gy = from.gy + dy;
        if (gx < 0 || gy < 0 || gx >= FLOOR_COLS || gy >= FLOOR_ROWS || cells.has(key(gx, gy))) continue;
        const room = { gx, gy };
        cells.set(key(gx, gy), room);
        rooms.push(room);
        links.push([from, room]);
    }
    // Tipos: a final é a mais distante (em passarelas) da inicial; o resto é de combate
    const neighbors = r => links.filter(([p, q]) => p === r || q === r).map(([p, q]) => (p === r ? q : p));
    const dist = new Map([[start, 0]]);
    const parent = new Map();
    const queue = [start];
    while (queue.length) {
        const r = queue.shift();
        for (const o of neighbors(r)) {
            if (!dist.has(o)) { dist.set(o, dist.get(r) + 1); parent.set(o, r); queue.push(o); }
        }
    }
    const far = Math.max(...rooms.map(r => dist.get(r)));
    const finals = rooms.filter(r => dist.get(r) === far);
    const final = finals[Math.floor(Math.random() * finals.length)];
    const mainPath = new Set([final]);
    for (let r = final; parent.has(r); r = parent.get(r)) mainPath.add(parent.get(r));
    for (const r of rooms) r.type = r === start ? 'start' : r === final ? 'final' : 'combat';
    // Elite: no 2º e no 4º andar de cada mundo, de preferência fora do caminho principal
    // (e longe da sala inicial: não é a primeira luta do andar)
    const eliteSpare = rooms.filter(r => r.type === 'combat').sort((a, b) => ((dist.get(a) < 2) - (dist.get(b) < 2)) || (mainPath.has(a) - mainPath.has(b)) || (Math.random() - 0.5));
    for (let i = 0; i < (floorHasElite(floorN) ? 1 : 0); i++) {
        const room = eliteSpare.shift();
        if (room && rooms.filter(r => r.type === 'combat').length > 1) room.type = 'elite';
    }
    // Passagens extras entre salas vizinhas (55%): o andar ganha voltas e atalhos. A final fica com uma entrada só
    // (o fim do caminho).
    const deadEnd = r => r.type === 'final';
    for (const a of rooms) {
        for (const [dx, dy] of [[1, 0], [0, 1]]) {
            const b = cells.get(key(a.gx + dx, a.gy + dy));
            if (!b || deadEnd(a) || deadEnd(b)) continue;
            if ((a.type === 'start' && b.type === 'elite') || (a.type === 'elite' && b.type === 'start')) continue; // a elite não fica colada no início
            if (!links.some(([p, q]) => (p === a && q === b) || (p === b && q === a)) && Math.random() < FLOOR_EXTRA_LINKS) links.push([a, b]);
        }
    }
    // Tamanho e estilo de cada sala, e o retângulo no mundo (centrado na casa da grade)
    for (const r of rooms) {
        const size = r.type === 'final' ? ROOM_SIZES.large
            : r.type === 'start' ? ROOM_SIZES.large // cabe as 3 bancas dos vendedores
            : r.type === 'elite' ? (Math.random() < 0.5 ? ROOM_SIZES.medium : ROOM_SIZES.large)
            : [ROOM_SIZES.small, ROOM_SIZES.medium, ROOM_SIZES.large][Math.floor(Math.random() * 3)];
        r.w = size.w;
        r.h = size.h;
        const styles = DISTRICT_WORLDS[worldId].styles;
        r.style = styles[Math.floor(Math.random() * styles.length)];
        const ccx = FLOOR_MARGIN + r.gx * CELL_X + CELL_X / 2, ccy = FLOOR_MARGIN + r.gy * CELL_Y + CELL_Y / 2;
        r.x0 = ccx - r.w / 2;
        r.y0 = ccy - r.h / 2;
        r.x1 = r.x0 + r.w;
        r.y1 = r.y0 + r.h;
        r.cx = ccx;
        r.cy = ccy;
        r.links = [];
        r.visited = false;
        r.cleared = r.type === 'start'; // sala sem luta
        r.cache = null;
    }
    const corridors = links.map(([a, b]) => {
        const horizontal = a.gy === b.gy;
        const [p, q] = horizontal ? (a.gx < b.gx ? [a, b] : [b, a]) : (a.gy < b.gy ? [a, b] : [b, a]);
        const c = { a: p, b: q, horizontal };
        // Área andável (centro do lutador): entra um pouco nas duas salas para não ter degrau
        c.walk = horizontal
            ? { left: p.x1 - 6, right: q.x0 + 6, top: p.cy - CORRIDOR_WALK, bottom: p.cy + CORRIDOR_WALK }
            : { left: p.cx - CORRIDOR_WALK, right: p.cx + CORRIDOR_WALK, top: p.y1 - 6, bottom: q.y0 + 6 };
        p.links.push(c);
        q.links.push(c);
        return c;
    });
    start.visited = true;
    return { rooms, corridors, start, final };
}

// --- Salas montadas na hora, no tema da Neon City ---
// Cada sala sorteia um piso (Praça ou Telhado), as peças desse piso e um padrão de arrumação. As peças nunca
// tampam a boca das passarelas nem o caminho entre elas e o meio da sala (dá sempre para atravessar).
// (as peças de cada estilo de sala ficam em mundos.js: ROOM_PIECES)
const ROOM_PATTERNS = ['scatter', 'ring', 'lanes', 'islands', 'mirror'];

function furnishRoom(room) {
    if (room.type !== 'combat' && room.type !== 'final' && room.type !== 'elite') return [];
    const pieces = ROOM_PIECES[room.style];
    const pick = () => pieces[Math.floor(Math.random() * pieces.length)];
    const { x0, y0, w, h, cx, cy } = room;
    const at = (fx, fy) => ({ x: x0 + fx * w, y: y0 + fy * h });
    const pattern = ROOM_PATTERNS[Math.floor(Math.random() * ROOM_PATTERNS.length)];
    let spots = [];
    if (pattern === 'scatter') {
        const n = 6 + Math.floor(Math.random() * 5);
        for (let i = 0; i < n; i++) spots.push({ ...at(0.1 + Math.random() * 0.8, 0.12 + Math.random() * 0.76), kind: pick() });
    } else if (pattern === 'ring') {
        const kind = pick(), n = 8, rad = Math.min(w, h) * 0.32;
        for (let i = 0; i < n; i++) {
            const a = (i / n) * Math.PI * 2 + Math.PI / n;
            spots.push({ x: cx + Math.cos(a) * rad * (w / h > 1.4 ? 1.4 : 1), y: cy + Math.sin(a) * rad, kind });
        }
    } else if (pattern === 'lanes') {
        const kind = pick();
        const across = Math.random() < 0.5;
        for (const f of [0.3, 0.7]) {
            for (let k = 0.15; k <= 0.86; k += across ? 0.14 : 0.2) spots.push({ ...(across ? at(k, f) : at(f, k)), kind });
        }
    } else if (pattern === 'islands') {
        for (let i = 0; i < 3; i++) {
            const c = at(0.2 + Math.random() * 0.6, 0.2 + Math.random() * 0.6), kind = pick();
            for (let k = 0; k < 3; k++) spots.push({ x: c.x + (Math.random() - 0.5) * 90, y: c.y + (Math.random() - 0.5) * 60, kind });
        }
    } else {
        // espelhado: metade sorteada e a outra metade igual, do outro lado
        const n = 3 + Math.floor(Math.random() * 3);
        for (let i = 0; i < n; i++) {
            const fx = 0.1 + Math.random() * 0.33, fy = 0.12 + Math.random() * 0.76, kind = pick();
            spots.push({ ...at(fx, fy), kind }, { ...at(1 - fx, fy), kind });
        }
    }
    // O que não pode ser tampado: as bocas das passarelas e o caminho de cada uma até o meio da sala
    const mouths = room.links.map(c => corridorMouth(c, room));
    const nearSegment = (p, a, b) => {
        const dx = b.x - a.x, dy = b.y - a.y, len2 = dx * dx + dy * dy || 1;
        const k = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / len2));
        return Math.hypot(p.x - (a.x + dx * k), p.y - (a.y + dy * k));
    };
    const kept = [];
    for (const s of spots) {
        if (s.x < x0 + 40 || s.x > x0 + w - 40 || s.y < y0 + 40 || s.y > y0 + h - 40) continue;
        if (mouths.some(m => Math.hypot(s.x - m.x, s.y - m.y) < 150)) continue;
        if (mouths.some(m => nearSegment(s, m, { x: cx, y: cy }) < 58)) continue;
        if (Math.hypot(s.x - cx, s.y - cy) < 60) continue;
        if (kept.some(k => Math.hypot(k.x - s.x, k.y - s.y) < 62)) continue;
        kept.push(s);
    }
    return kept.map(s => makeObstacle(s.kind, s.x, s.y));
}

// Ponto onde a passarela encontra a sala
function corridorMouth(c, room) {
    if (c.horizontal) return { x: room === c.a ? room.x1 : room.x0, y: room.cy };
    return { x: room.cx, y: room === c.a ? room.y1 : room.y0 };
}

// Monta o andar n: mapa novo, jogadores no meio da sala inicial
function startFloor(n) {
    const d = district;
    d.floor = n;
    // Mundo do andar: 5 andares em cada mundo, na ordem sorteada no começo da run (troca depois do chefe)
    const newWorld = n > 1 && (n - 1) % FLOORS_PER_WORLD === 0;
    d.world = d.worldOrder[Math.floor((n - 1) / FLOORS_PER_WORLD)] || DISTRICT_WORLD_POOL[0];
    d.voidPattern = null;
    // Sorteia até sair um andar com todas as salas (na grade pequena, às vezes o sorteio não cabe)
    let floor = null;
    const count = floorRoomCount();
    for (let tries = 0; tries < 20; tries++) {
        floor = generateFloor(count, n, d.world);
        if (floor.rooms.length === count) break;
    }
    Object.assign(d, floor);
    // A sala final não tranca: o grupo vai aonde quiser (o minimapa sempre mostra onde ela fica)
    resetBossMode(); // drones, avisos e feixes da Matriarca do andar anterior
    d.walkable = null; // área andável do andar novo (montada no primeiro uso)
    // O que o setupArena faria, mas para o andar inteiro
    mapId = 'plaza';
    obstacles = [];
    hazards = [];
    shockwaves = [];
    walls = [];
    lifeOrbs = [];
    pickups = [];
    bushes = [];
    projectiles = [];
    mapState = createMapState(MAPS.plaza);
    mapState.banner = 0;
    floorCache = null;
    for (const r of d.rooms) obstacles.push(...furnishRoom(r));
    fighters = fighters.filter(f => !f.isMob);
    d.current = d.start;
    d.leader = null;
    d.locked = false;
    d.phase = 'explore';
    d.spawns = [];
    d.portal = null;
    d.capsules = [];
    d.chips = [];
    d.blasts = [];
    d.toxic = [];
    d.eggs = [];
    d.yarns = [];
    d.meowRings = [];
    // Mundo das Teias: teias no chão das salas de luta (quem pisa fica lento)
    d.webs = d.world === 'web' ? d.rooms.filter(r => r.type !== 'start').flatMap(makeRoomWebs) : [];
    d.elite = null;
    removeEliteBar();
    d.groups = [];
    if (d.credits === undefined) d.credits = VENDOR_START_CREDITS; // o caixa passa de um andar para o outro
    setupStations();
    setArenaTo(d.start);
    const players = fighters.filter(f => !f.isMob);
    players.forEach((f, i) => {
        f.x = d.start.cx + (i - (players.length - 1) / 2) * 50;
        f.y = d.start.cy;
        f.kbx = 0; f.kby = 0;
        f.dash = null;
        if (f.isDead) revivePlayer(f, f.x, f.y);
    });
    bringTurrets(d.start);
    d.cam = null; // a câmera pula direto para o grupo
    const worldFloor = (n - 1) % FLOORS_PER_WORLD + 1;
    announcer.call(`FLOOR ${n}`, { color: '#3ff6ff', priority: 2, sub: newWorld ? `NOVO MUNDO: ${DISTRICT_WORLDS[d.world].name}` : isBossFloor(n) ? `${DISTRICT_WORLDS[d.world].name} · ANDAR DO CHEFE` : `${DISTRICT_WORLDS[d.world].name} · ${worldFloor}/${FLOORS_PER_WORLD}` });
}

// A arena (onde as habilidades, os tiros e o locutor se baseiam) é sempre a sala atual
function setArenaTo(room) {
    arena = { left: room.x0, top: room.y0, right: room.x1, bottom: room.y1 };
}

function revivePlayer(f, x, y) {
    f.isDead = false;
    f.deathTimer = 0;
    f.health = Math.round(f.maxHealth * ROOM_REVIVE_HEALTH);
    f.x = x; f.y = y;
    floatingTexts.push(new FloatingText(f.x, f.y - f.height - 16, 'DE VOLTA!', '#6dff8a'));
}

// --- A cada passo ---
function updateDistrict() {
    const d = district;
    if (!d) return;
    d.steps++;
    slowEnergyGain();
    updatePets();
    updateVendors();
    updateDashes();
    updateCapsules();
    updateChips();
    updateEliteHazards();
    updateBossHazards();
    updateWebPatches(d.webs);
    if (d.steps % 3 === 0) updateEliteBar();
    // Inimigos que já terminaram de cair saem da lista
    if (d.steps % 30 === 0) fighters = fighters.filter(f => !(f.isMob && f.isDead && f.deathTimer <= 0));

    // Troca de andar: escurece, monta o próximo e clareia
    if (d.fadeDir) {
        d.fade += d.fadeDir / ROOM_FADE;
        if (d.fadeDir > 0 && d.fade >= 1) { d.fade = 1; d.fadeDir = -1; startFloor(d.floor + 1); }
        else if (d.fadeDir < 0 && d.fade <= 0) { d.fade = 0; d.fadeDir = 0; }
    }

    const players = fighters.filter(f => !f.isMob && alive(f));
    if (d.phase === 'explore' || d.phase === 'floorClear') {
        // Em que sala cada um está: a primeira vez numa sala não limpa fecha as barreiras
        for (const f of players) {
            const room = d.rooms.find(r => f.x > r.x0 + ROOM_ENTER_INSET && f.x < r.x1 - ROOM_ENTER_INSET && f.y > r.y0 + ROOM_ENTER_INSET && f.y < r.y1 - ROOM_ENTER_INSET);
            if (!room) continue;
            if (room !== d.current) { d.current = room; d.leader = f; room.visited = true; setArenaTo(room); }
            // Sala ainda não limpa fecha e começa a luta (também depois da final, com o portal já aberto)
            if (!room.cleared) { lockRoom(room, f); break; }
        }
        if (d.phase !== 'fight') pullStragglers(players);
        // Portal do próximo andar
        if (d.portal && !d.fadeDir && players.some(f => Math.hypot(f.x - d.portal.x, f.y - d.portal.y) < 44)) {
            d.fadeDir = 1;
            sfx.play('vex_special');
        }
    } else if (d.phase === 'fight') {
        if (d.delay > 0) d.delay--;
        // Avisos no chão viram inimigos
        for (const s of d.spawns) {
            if (--s.t > 0) continue;
            if (s.boss) { spawnBoss(s); continue; }
            if (s.elite) { spawnElite(s); continue; }
            fighters.push(new DistrictEnemy(s.kind, s.x, s.y, d.scale));
            for (let i = 0; i < 6; i++) particles.push(new Particle(s.x + (Math.random() - 0.5) * 24, s.y - 4, '#ff3b6b', 0, { x: (Math.random() - 0.5) * 2, y: -1 - Math.random() * 2 }));
        }
        d.spawns = d.spawns.filter(s => s.t > 0);
        const mobs = fighters.filter(f => f.isMob && alive(f)).length;
        if (!d.spawns.length && d.delay <= 0) {
            // Próximo grupo da onda: quando sobrar pouca gente de pé (ou depois de um tempo)
            updateEliteFight();
            if (d.groups.length) {
                if (--d.groupTimer <= 0 || mobs <= WAVE_GROUP_ALIVE) releaseGroup();
            } else if (d.wave < d.waves && mobs <= Math.floor(d.waveSize * WAVE_NEXT_AT)) spawnWave();
            else if (d.wave >= d.waves && mobs === 0 && !d.groups.length) roomCleared();
        }
    }
    if (d.victoryAt && d.steps >= d.victoryAt) { d.victoryAt = 0; districtVictory(); }
    if (d.steps % 10 === 0) updateDistrictBar();
}

// Entrou numa sala ainda não limpa: barreiras fecham, quem está fora é puxado para dentro e as ondas começam
function lockRoom(room, entrant) {
    const d = district;
    d.phase = 'fight';
    d.locked = true;
    d.leader = entrant;
    setArenaTo(room);
    const others = fighters.filter(f => !f.isMob && alive(f) && f !== entrant);
    others.forEach((f, i) => {
        const inside = f.x > room.x0 && f.x < room.x1 && f.y > room.y0 && f.y < room.y1;
        if (!inside) pullTo(f, entrant.x + (i % 2 ? 40 : -40), entrant.y + 30 * (i + 1));
    });
    bringTurrets(room);
    vendorsOnRoomStart(); // Escudo do Bruto volta cheio
    // Dificuldade: cresce a cada andar; mais jogadores, mais inimigos; a sala final do andar é mais dura
    const n = d.floor; // andar 1 a 15 da run
    const humans = fighters.filter(f => !f.isMob).length;
    const final = room.type === 'final';
    // 2 ondas com 15 inimigos no total (mais 50% por jogador a mais), divididos ao acaso: cada onda fica com 40% a 60%.
    // A dificuldade das salas seguintes vem da vida e do dano dos inimigos (d.scale), não da quantidade.
    const total = Math.round(ROOM_ENEMIES * (1 + 0.5 * (humans - 1)));
    const first = Math.round(total * (0.4 + Math.random() * 0.2));
    d.waves = ROOM_WAVES;
    d.waveSizes = [first, total - first];
    d.waveSize = first;
    d.robotShare = Math.min(0.45, 0.15 + 0.05 * n);
    d.scale = { hp: (1 + 0.15 * (n - 1)) * (final ? 1.25 : 1), damage: 1 + 0.08 * (n - 1) };
    // Elites e chefes já têm muita vida: crescem bem mais devagar que os inimigos comuns (senão, no andar 2,
    // um chefe passava de 17 mil de vida e a luta levava 5 minutos)
    d.eliteScale = { hp: 1 + ELITE_HP_GROWTH * (n - 1), damage: d.scale.damage };
    d.wave = 0;
    d.spawns = [];
    d.groups = [];
    d.delay = ROOM_INTRO;
    sfx.play('defense_break');
    const bossKind = DISTRICT_WORLDS[d.world].boss;
    if (final && bossKind && isBossFloor(d.floor)) {
        startBossFight(room, bossKind);
        announcer.call('BOSS!', { color: '#ff3b6b', priority: 3, sub: ELITE_TYPES[bossKind].name.toUpperCase() });
        return;
    }
    if (room.type === 'elite') {
        startEliteFight(room, humans);
        announcer.call('ELITE!', { color: '#ffb347', priority: 3, sub: ELITE_TYPES[ELITE_BY_STYLE[room.style] || 'abomination'].name.toUpperCase() });
        return;
    }
    announcer.call(final ? 'FINAL ROOM!' : 'LOCKED!', { color: final ? '#ffb347' : '#ff3b6b', priority: 2 });
}

// As torretas do Gear não somem com o tempo: as que ficaram para trás (em outra sala ou no andar anterior)
// são remontadas em volta dele na sala nova
function bringTurrets(room) {
    turrets = turrets.filter(t => !t.done && alive(t.owner));
    const inside = t => t.x > room.x0 && t.x < room.x1 && t.y > room.y0 && t.y < room.y1;
    for (const t of turrets) {
        if (inside(t)) continue;
        const o = t.owner;
        for (let k = 0; k < 8; k++) {
            const a = (k / 8) * Math.PI * 2 + Math.random() * 0.4;
            t.x = Math.max(room.x0 + 20, Math.min(room.x1 - 20, o.x + Math.cos(a) * 48));
            t.y = Math.max(room.y0 + 20, Math.min(room.y1 - 20, o.y + Math.sin(a) * 48));
            if (!turrets.some(u => u !== t && Math.hypot(u.x - t.x, u.y - t.y) < 32)) break;
        }
        for (let i = 0; i < 6; i++) particles.push(new Particle(t.x + (Math.random() - 0.5) * 20, t.y - 14, '#3ff6ff', 0, { x: 0, y: -1 - Math.random() }));
    }
}

// Quem ficou muito longe do líder (quem entrou por último numa sala) é puxado até ele, com um rastro neon
function pullStragglers(players) {
    const d = district;
    const leader = alive(d.leader) ? d.leader : players[0];
    if (!leader) return;
    players.forEach((f, i) => {
        if (f === leader || distance(f, leader) < PULL_DIST) return;
        pullTo(f, leader.x - 40 + (i % 2) * 80, leader.y + 30);
    });
}

function pullTo(f, x, y) {
    const from = { x: f.x, y: f.chestY };
    f.x = x; f.y = y;
    f.kbx = 0; f.kby = 0;
    f.dash = null;
    districtClamp(f);
    const steps = 14;
    for (let i = 0; i < steps; i++) {
        const k = i / steps;
        particles.push(new Particle(from.x + (f.x - from.x) * k, from.y + (f.chestY - from.y) * k, TEAM_COLORS[f.team], 0, { x: 0, y: -0.5 }));
    }
    floatingTexts.push(new FloatingText(f.x, f.y - f.height - 16, 'PUXADO!', '#3ff6ff'));
    sfx.play('vex_step');
}

// Onda em grupos de 3 ou 4: o primeiro grupo vem logo; os outros esperam até sobrarem poucos inimigos de pé.
// A quantidade total da onda não muda; ela só chega em sequência, sem todo mundo junto.
function spawnWave() {
    const d = district;
    d.wave++;
    if (d.waveSizes) d.waveSize = d.waveSizes[d.wave - 1] || d.waveSize;
    let left = d.waveSize;
    d.groups = [];
    while (left > 0) {
        const size = Math.min(left, WAVE_GROUP_MIN + Math.floor(Math.random() * (WAVE_GROUP_MAX - WAVE_GROUP_MIN + 1)));
        d.groups.push(Array.from({ length: size }, pickEnemyKind));
        left -= size;
    }
    releaseGroup();
    if (d.wave > 1) announcer.call(`WAVE ${d.wave}`, { color: '#ffb347', priority: 1 });
}

// Solta o próximo grupo: todos nascem juntos num ponto da sala longe dos jogadores (com o aviso no chão)
function releaseGroup() {
    const d = district;
    const kinds = d.groups.shift();
    if (!kinds) return;
    d.groupTimer = WAVE_GROUP_MAX_WAIT;
    const center = spawnSpot(fighters.filter(f => !f.isMob && alive(f)));
    kinds.forEach((kind, i) => {
        const a = (i / kinds.length) * Math.PI * 2 + Math.random();
        const x = Math.max(arena.left + 20, Math.min(arena.right - 20, center.x + Math.cos(a) * (i ? 40 : 0)));
        const y = Math.max(arena.top + 20, Math.min(arena.bottom - 20, center.y + Math.sin(a) * (i ? 26 : 0)));
        d.spawns.push({ x, y, kind, t: ROOM_SPAWN_WARN + i * 6 });
    });
}

// Lugar livre (fora dos obstáculos) e longe dos jogadores, dentro da sala atual
function spawnSpot(players) {
    const free = (x, y) => obstacles.every(o => {
        if (isRound(o)) return Math.hypot(x - o.x, y - o.y) > o.r + 20;
        const p = closestPointOnRect(x, y, o);
        return Math.hypot(x - p.x, y - p.y) > 20;
    });
    let best = null, bestD = -1;
    for (let i = 0; i < 20; i++) {
        const x = arena.left + 30 + Math.random() * (arena.right - arena.left - 60);
        const y = arena.top + 30 + Math.random() * (arena.bottom - arena.top - 60);
        if (!free(x, y)) continue;
        const d = players.length ? Math.min(...players.map(p => Math.hypot(p.x - x, p.y - y))) : Infinity;
        if (d >= ROOM_SPAWN_MIN_DIST) return { x, y };
        if (d > bestD) { best = { x, y }; bestD = d; }
    }
    return best || { x: (arena.left + arena.right) / 2, y: (arena.top + arena.bottom) / 2 };
}

function roomCleared() {
    const d = district;
    const room = d.current;
    room.cleared = true;
    d.cleared++;
    d.locked = false;
    sfx.play('heal');
    const players = fighters.filter(f => !f.isMob);
    const anchor = players.find(f => alive(f)) || players[0];
    players.forEach((f, i) => {
        if (f.isDead) revivePlayer(f, anchor.x + (i % 2 ? 40 : -40), anchor.y + 30);
        else f.heal(f.maxHealth * ROOM_CLEAR_HEAL, null);
    });
    if (room.type === 'final') {
        d.phase = 'floorClear';
        if (d.floor >= DISTRICT_FLOORS) {
            // Último chefe: o distrito está livre (a tela de vitória vem logo depois)
            d.victoryAt = d.steps + 150;
            announcer.call('DISTRICT CLEARED!', { color: '#ffd23f', priority: 3, sub: 'O DISTRITO ZERO ESTÁ LIVRE' });
            return;
        }
        d.portal = { x: room.cx, y: room.cy };
        announcer.call('FLOOR CLEARED!', { color: '#ffd23f', priority: 3, sub: isBossFloor(d.floor) ? 'O PORTAL LEVA PARA O PRÓXIMO MUNDO' : 'ENTREM NO PORTAL' });
    } else {
        d.phase = 'explore';
        announcer.call('ROOM CLEARED!', { color: '#6dff8a', priority: 2 });
    }
}

// Salas de luta do andar ainda não limpas (sem contar a final)
function fightRoomsLeft() {
    return district.rooms.filter(r => (r.type === 'combat' || r.type === 'elite') && !r.cleared).length;
}

// Inimigo derrotado (chamado pelo knockOut): conta e carrega a ultimate de quem derrubou
function districtOnKill(mob, killer) {
    const d = district;
    if (!d) return;
    d.kills++;
    if (killer && !killer.isMob && alive(killer)) killer.energy = Math.min(killer.maxEnergy, killer.energy + ROOM_KILL_ENERGY);
    vendorsOnKill(killer);
    dropChips(mob);
    if (mob.isElite) onEliteDown(mob);
    // Cápsula de vida: sorte, ou garantida depois de muitos abates sem nenhuma
    d.sinceCapsule = (d.sinceCapsule || 0) + 1;
    if (Math.random() < CAPSULE_CHANCE || d.sinceCapsule >= CAPSULE_PITY) {
        d.sinceCapsule = 0;
        const a = Math.random() * Math.PI * 2;
        d.capsules.push({ x: mob.x, y: mob.y, vx: Math.cos(a) * 2, vy: Math.sin(a) * 1.2, life: CAPSULE_LIFE, hop: 0 });
    }
}

// Cápsulas no chão: pulinho ao cair, puxadas por quem chega perto, curam quem encosta e somem depois de um tempo
function updateCapsules() {
    const d = district;
    for (const c of d.capsules) {
        c.life--;
        c.hop++;
        c.x += c.vx; c.y += c.vy;
        c.vx *= 0.88; c.vy *= 0.88;
        const near = fighters.filter(f => !f.isMob && alive(f)).sort((p, q) => Math.hypot(p.x - c.x, p.y - c.y) - Math.hypot(q.x - c.x, q.y - c.y))[0];
        if (!near) continue;
        const dist = Math.hypot(near.x - c.x, near.y - c.y);
        if (dist < 24) {
            near.heal(near.maxHealth * (c.heal || CAPSULE_HEAL), null);
            sfx.play('heal');
            for (let i = 0; i < 10; i++) particles.push(new Particle(near.x + (Math.random() - 0.5) * 20, near.chestY + (Math.random() - 0.5) * 20, '#6dff8a', 0, { x: (Math.random() - 0.5) * 2, y: -1 - Math.random() * 2 }));
            c.life = 0;
        } else if (dist < CAPSULE_MAGNET) {
            const k = 6 / dist;
            c.x += (near.x - c.x) * k;
            c.y += (near.y - c.y) * k;
        }
    }
    d.capsules = d.capsules.filter(c => c.life > 0);
}

// Cápsula: pílula verde neon com uma cruz, flutuando de leve (pisca antes de sumir)
function drawCapsule(c) {
    if (c.life < 120 && Math.floor(c.life / 6) % 2 === 0) return;
    const lift = c.hop < 16 ? Math.sin((c.hop / 16) * Math.PI) * 14 : 4 + Math.sin(c.hop * 0.1) * 2;
    const x = c.x, y = c.y - 10 - lift;
    ctx.save();
    if (c.big) {
        // cápsula grande da elite: o dobro do tamanho
        ctx.translate(x, y);
        ctx.scale(1.8, 1.8);
        ctx.translate(-x, -y);
    }
    ctx.fillStyle = 'rgba(5, 0, 15, 0.45)';
    ctx.beginPath(); ctx.ellipse(c.x, c.y, 8, 3, 0, 0, Math.PI * 2); ctx.fill();
    const glow = ctx.createRadialGradient(x, y, 2, x, y, 20);
    glow.addColorStop(0, 'rgba(109, 255, 138, 0.45)');
    glow.addColorStop(1, 'rgba(109, 255, 138, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x - 20, y - 20, 40, 40);
    ctx.fillStyle = '#0a2a14';
    ctx.fillRect(x - 8, y - 5, 16, 10);
    ctx.fillStyle = '#6dff8a';
    ctx.fillRect(x - 7, y - 4, 14, 8);
    ctx.fillStyle = '#eafff0';
    ctx.fillRect(x - 1, y - 3, 2, 6);
    ctx.fillRect(x - 3, y - 1, 6, 2);
    ctx.restore();
}

// Energia: o que subiu desde o último passo vale só DISTRICT_ENERGY_RATE (gastar a ultimate não é afetado)
function slowEnergyGain() {
    for (const f of fighters) {
        if (f.isMob) continue;
        if (f.prevEnergy !== undefined && f.energy > f.prevEnergy) {
            f.energy = f.prevEnergy + (f.energy - f.prevEnergy) * DISTRICT_ENERGY_RATE;
            // Perto do máximo o ganho fica tão pequeno que a barra nunca completaria (159,99 de 160): completa
            if (f.maxEnergy - f.energy < 0.2) f.energy = f.maxEnergy;
        }
        f.prevEnergy = f.energy;
    }
}

// Golpes mais rápidos: depois de cada golpe (ou tiro) dos jogadores, a recarga fica menor
const fighterAttackBase = Fighter.prototype.attack;
Fighter.prototype.attack = function (type) {
    const before = this.attackCooldown;
    fighterAttackBase.call(this, type);
    if (match.district && !this.isMob && (type === 'punch' || type === 'strong_punch') && this.attackCooldown > before) {
        this.attackCooldown = Math.max(1, Math.round(this.attackCooldown * DISTRICT_ATTACK_SPEED));
    }
};

// --- Onde dá para andar ---
// Com as barreiras fechadas (e para os inimigos, sempre), só a sala atual; com elas abertas, as salas e as
// passarelas. Fora disso, volta para o ponto andável mais perto. (Chamado pelo resolveCollisions.)
function districtClamp(f) {
    const d = district;
    const clampTo = (x, y, r) => ({ x: Math.max(r.left, Math.min(r.right, x)), y: Math.max(r.top, Math.min(r.bottom, y)) });
    if (!d || f.isMob || d.locked) {
        const p = clampTo(f.x, f.y, arena);
        f.x = p.x; f.y = p.y;
        return;
    }
    const areas = d.walkable || (d.walkable = [
        ...d.rooms.map(r => ({ left: r.x0, top: r.y0, right: r.x1, bottom: r.y1 })),
        ...d.corridors.map(c => c.walk),
    ]);
    let best = null, bestD = Infinity;
    for (const r of areas) {
        if (f.x >= r.left && f.x <= r.right && f.y >= r.top && f.y <= r.bottom) return;
        const p = clampTo(f.x, f.y, r);
        const dd = Math.hypot(p.x - f.x, p.y - f.y);
        if (dd < bestD) { best = p; bestD = dd; }
    }
    if (best) { f.x = best.x; f.y = best.y; }
}

// --- Dash ---
function districtDash(f) {
    if (!alive(f) || f.isParalyzed || f.isInsideOpponent || f.dash || !(f.dashCharges > 0)) return;
    // Direção: a que o jogador está segurando; parado, para longe do inimigo mais perto
    let dir = f.gamepadIndex !== null || f.onPhone ? { ...f.padMove } : normalize((f.keys.right ? 1 : 0) - (f.keys.left ? 1 : 0), (f.keys.down ? 1 : 0) - (f.keys.up ? 1 : 0));
    if (Math.hypot(dir.x, dir.y) < 0.2) {
        const enemy = nearestEnemy(f);
        dir = enemy ? directionTo(enemy, f) : { x: -f.facing, y: 0 };
    }
    dir = normalize(dir.x, dir.y);
    f.dash = { dir, t: DASH_STEPS };
    f.dashCharges--;
    f.dashInvuln = DASH_INVULN;
    f.isChargingPunch = false;
    if (Math.abs(dir.x) > 0.1) f.facing = dir.x > 0 ? 1 : -1;
    sfx.play('vex_step');
}

function updateDashes() {
    for (const f of fighters) {
        if (f.isMob || f.dashCharges === undefined) continue;
        if (f.dashInvuln > 0) f.dashInvuln--;
        if (f.dashCharges < (f.dashMax || DASH_CHARGES) && ++f.dashRecharge >= DASH_RECHARGE) { f.dashCharges++; f.dashRecharge = 0; }
        if (!f.dash) continue;
        if (!alive(f)) { f.dash = null; continue; }
        f.x += f.dash.dir.x * DASH_SPEED;
        f.y += f.dash.dir.y * DASH_SPEED;
        f.kbx = 0; f.kby = 0;
        particles.push(new Particle(f.x - f.dash.dir.x * 10, f.chestY + (Math.random() - 0.5) * 16, TEAM_COLORS[f.team], 0, { x: -f.dash.dir.x, y: -f.dash.dir.y }));
        if (--f.dash.t <= 0) f.dash = null;
    }
}

// --- Mira: o inimigo mais perto, dando prioridade a quem está à frente ---
// "À frente" é para onde o jogador anda (ou, parado, para onde está virado). Quem está atrás conta como mais
// longe; o alvo atual só troca se o novo for bem melhor (a mira não fica pulando entre dois inimigos).
function districtTarget(f) {
    const moving = Math.hypot(f.moveX, f.moveY) > 0.3;
    const look = moving ? normalize(f.moveX, f.moveY) : { x: f.facing, y: 0 };
    const score = e => {
        const d = distance(f, e);
        const dot = d > 0 ? ((e.x - f.x) * look.x + (e.y - f.y) * look.y) / d : 1;
        return d * (dot < -0.2 ? 1.8 : dot < 0.3 ? 1.25 : 1);
    };
    let best = null, bestScore = Infinity;
    for (const e of enemiesOf(f)) {
        if (e.spawnTimer > 0 || e.isInsideOpponent || e.shielded) continue; // Matriarca com escudo: a mira vai nas torres
        const s = score(e);
        if (s < bestScore) { best = e; bestScore = s; }
    }
    const current = f.target;
    if (best && alive(current) && current !== best && current.team !== f.team && score(current) < bestScore * 1.15) return current;
    return best;
}

// --- Fim ---
// Venceu o último chefe: tela de vitória com o resumo da run
function districtVictory() {
    gameState = 'GAMEOVER';
    aiControllers.forEach(ai => ai.stop());
    cancelAnimationFrame(gameLoopId);
    gameOverScreen.classList.remove('hidden');
    showMatchStats();
    announcer.say('winner');
    const d = district;
    const s = Math.floor(d.steps / 60);
    winText.innerText = `DISTRITO ZERO LIVRE!\n${DISTRICT_FLOORS} andares · ${DISTRICT_FLOORS / FLOORS_PER_WORLD} chefes · ${d.kills} inimigos · ⏱ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    winText.style.color = '#ffd23f';
}

function districtCheckGameOver() {
    if (fighters.some(f => !f.isMob && alive(f))) return;
    gameState = 'GAMEOVER';
    aiControllers.forEach(ai => ai.stop());
    cancelAnimationFrame(gameLoopId);
    gameOverScreen.classList.remove('hidden');
    showMatchStats();
    announcer.say('game_over');
    const d = district;
    const s = Math.floor(d.steps / 60);
    winText.innerText = `DISTRITO ZERO\n${match.humans > 1 ? 'Vocês chegaram' : 'Você chegou'} ao andar ${d.floor}/${DISTRICT_FLOORS} · ${d.kills} inimigos · ⏱ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    winText.style.color = '#ff3b6b';
}

// --- Câmera ---
// Segue o meio do grupo; com as barreiras fechadas, enquadra a sala inteira. Afasta (até 70%) quando o grupo
// se espalha. Chamada pelo draw() no lugar da escala fixa.
function districtView() {
    const d = district;
    const players = fighters.filter(f => !f.isMob && alive(f));
    const group = players.length ? players : fighters.filter(f => !f.isMob);
    let tx, ty, tz = 1;
    if (d.locked || !group.length) {
        tx = d.current.cx;
        ty = d.current.cy - CAMERA_LIFT;
        tz = Math.min(1, WORLD_W / (d.current.w + 150), WORLD_H / (d.current.h + 240)); // a sala grande cabe inteira
    } else {
        const xs = group.map(f => f.x), ys = group.map(f => f.y);
        tx = (Math.min(...xs) + Math.max(...xs)) / 2;
        ty = (Math.min(...ys) + Math.max(...ys)) / 2 - CAMERA_LIFT;
        const spreadW = Math.max(...xs) - Math.min(...xs) + 520, spreadH = Math.max(...ys) - Math.min(...ys) + 380;
        tz = Math.max(0.7, Math.min(1, WORLD_W / spreadW, WORLD_H / spreadH));
    }
    if (!d.cam) d.cam = { x: tx, y: ty, z: tz };
    d.cam.x += (tx - d.cam.x) * 0.12;
    d.cam.y += (ty - d.cam.y) * 0.12;
    d.cam.z += (tz - d.cam.z) * 0.08;
    const s = viewScale * d.cam.z;
    ctx.setTransform(s, 0, 0, s, canvasWidth / 2 - d.cam.x * s, canvasHeight / 2 - d.cam.y * s);
}

// Parte do mundo que aparece na tela agora
function districtVisible() {
    const d = district;
    const s = viewScale * d.cam.z;
    const hw = canvasWidth / 2 / s, hh = canvasHeight / 2 / s;
    return { left: d.cam.x - hw, top: d.cam.y - hh, right: d.cam.x + hw, bottom: d.cam.y + hh };
}

// --- Desenho do andar (no lugar do chão da arena) ---
function drawDistrictWorld() {
    const d = district;
    if (!d || !d.cam) return;
    const v = districtVisible();
    const sees = (l, t, r, b) => r > v.left && l < v.right && b > v.top && t < v.bottom;
    // Cidade lá embaixo (passa mais devagar que o chão: parece estar longe)
    if (!d.voidPattern) d.voidPattern = ctx.createPattern(makeWorldVoid(d.world), 'repeat');
    ctx.save();
    const ox = v.left * 0.45, oy = v.top * 0.45;
    ctx.translate(ox, oy);
    ctx.fillStyle = d.voidPattern;
    ctx.fillRect(v.left - ox - 2, v.top - oy - 2, v.right - v.left + 4, v.bottom - v.top + 4);
    ctx.restore();
    // Salas
    const M = 60;
    for (const r of d.rooms) {
        if (!sees(r.x0 - M, r.y0 - M, r.x1 + M, r.y1 + M)) continue;
        if (!r.cache) r.cache = renderRoomFloor(r, M);
        ctx.drawImage(r.cache, r.x0 - M, r.y0 - M);
        if (!r.visited) {
            // Sala ainda não vista: mais escura
            ctx.fillStyle = 'rgba(4, 2, 12, 0.45)';
            ctx.fillRect(r.x0 - ROOM_WALL, r.y0 - ROOM_WALL, r.w + ROOM_WALL * 2, r.h + ROOM_WALL * 2);
        }
    }
    // Passarelas (por cima da mureta, abrindo a passagem)
    for (const c of d.corridors) {
        const r = corridorRect(c);
        if (sees(r.x, r.y, r.x + r.w, r.y + r.h)) drawCorridor(c, r);
    }
    // Barreiras da sala em luta
    if (d.locked) for (const c of d.current.links) drawBarrier(c, d.current);
    if (d.portal) drawPortal(d.portal);
}

// Retângulo desenhado da passarela (da borda de uma sala até a outra)
function corridorRect(c) {
    const { a, b } = c;
    return c.horizontal
        ? { x: a.x1 + 2, y: a.cy - CORRIDOR_HALF, w: b.x0 - a.x1 - 4, h: CORRIDOR_HALF * 2 }
        : { x: a.cx - CORRIDOR_HALF, y: a.y1 + 2, w: CORRIDOR_HALF * 2, h: b.y0 - a.y1 - 4 };
}

// Passarela de metal suspensa: grade no chão, corrimãos neon e luzes de tempos em tempos
function drawCorridor(c, r) {
    const t = district.steps;
    ctx.save();
    // sombra embaixo (a passarela flutua sobre a cidade)
    ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
    if (c.horizontal) ctx.fillRect(r.x, r.y + r.h, r.w, 16); else ctx.fillRect(r.x + r.w, r.y, 16, r.h);
    const look = DISTRICT_WORLDS[district.world].corridor;
    ctx.fillStyle = look.floor;
    ctx.fillRect(r.x, r.y, r.w, r.h);
    // grade
    ctx.strokeStyle = look.grate;
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (c.horizontal) for (let x = r.x + 8; x < r.x + r.w; x += 18) { ctx.moveTo(x, r.y + 10); ctx.lineTo(x, r.y + r.h - 10); }
    else for (let y = r.y + 8; y < r.y + r.h; y += 18) { ctx.moveTo(r.x + 10, y); ctx.lineTo(r.x + r.w - 10, y); }
    ctx.stroke();
    // faixa do meio
    ctx.strokeStyle = look.stripe;
    ctx.setLineDash([16, 14]);
    ctx.lineDashOffset = -t * 0.6;
    ctx.beginPath();
    if (c.horizontal) { ctx.moveTo(r.x, r.y + r.h / 2); ctx.lineTo(r.x + r.w, r.y + r.h / 2); }
    else { ctx.moveTo(r.x + r.w / 2, r.y); ctx.lineTo(r.x + r.w / 2, r.y + r.h); }
    ctx.stroke();
    ctx.setLineDash([]);
    // corrimãos neon (com um traço largo translúcido no lugar do shadowBlur, que é caro)
    const rails = c.horizontal
        ? [[r.x, r.y + 3, r.x + r.w, r.y + 3], [r.x, r.y + r.h - 3, r.x + r.w, r.y + r.h - 3]]
        : [[r.x + 3, r.y, r.x + 3, r.y + r.h], [r.x + r.w - 3, r.y, r.x + r.w - 3, r.y + r.h]];
    for (const [x0, y0, x1, y1] of rails) {
        ctx.strokeStyle = look.railGlow;
        ctx.lineWidth = 8;
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
        ctx.strokeStyle = look.rail;
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    }
    // luzes nos corrimãos
    const len = c.horizontal ? r.w : r.h;
    for (let k = 40; k < len - 20; k += 110) {
        const on = 0.6 + 0.4 * Math.sin(t * 0.05 + k);
        for (const side of [0, 1]) {
            const lx = c.horizontal ? r.x + k : r.x + (side ? r.w - 3 : 3);
            const ly = c.horizontal ? r.y + (side ? r.h - 3 : 3) : r.y + k;
            const glow = ctx.createRadialGradient(lx, ly, 1, lx, ly, 26);
            glow.addColorStop(0, `rgba(${look.light}, ${0.35 * on})`);
            glow.addColorStop(1, `rgba(${look.light}, 0)`);
            ctx.fillStyle = glow;
            ctx.fillRect(lx - 26, ly - 26, 52, 52);
        }
    }
    ctx.restore();
}

// Barreira vermelha na boca da passarela enquanto a sala está em luta
function drawBarrier(c, room) {
    const m = corridorMouth(c, room);
    const pulse = 0.6 + 0.4 * Math.sin(district.steps * 0.2);
    ctx.save();
    ctx.strokeStyle = `rgba(255, 59, 107, ${0.25 * pulse})`;
    ctx.lineWidth = 14;
    const off = c.horizontal ? (room === c.a ? ROOM_WALL / 2 : -ROOM_WALL / 2) : 0;
    const offY = c.horizontal ? 0 : (room === c.a ? ROOM_WALL / 2 : -ROOM_WALL / 2);
    const x = m.x + off, y = m.y + offY;
    const line = () => {
        ctx.beginPath();
        if (c.horizontal) { ctx.moveTo(x, y - CORRIDOR_HALF); ctx.lineTo(x, y + CORRIDOR_HALF); }
        else { ctx.moveTo(x - CORRIDOR_HALF, y); ctx.lineTo(x + CORRIDOR_HALF, y); }
        ctx.stroke();
    };
    line();
    ctx.strokeStyle = '#ff3b6b';
    ctx.lineWidth = 3;
    line();
    // grade
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let k = -CORRIDOR_HALF + 12; k < CORRIDOR_HALF; k += 18) {
        if (c.horizontal) { ctx.moveTo(x - 6, y + k); ctx.lineTo(x + 6, y + k); }
        else { ctx.moveTo(x + k, y - 6); ctx.lineTo(x + k, y + 6); }
    }
    ctx.stroke();
    ctx.restore();
}

// Portal para o próximo andar, girando no meio da sala final
function drawPortal(p) {
    const t = district.steps;
    ctx.save();
    for (let i = 0; i < 3; i++) {
        const r = 30 + i * 10 + Math.sin(t * 0.08 + i) * 3;
        ctx.strokeStyle = ['#3ff6ff', '#ff4dff', '#ffd23f'][i];
        ctx.globalAlpha = 0.8 - i * 0.2;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, r, r * 0.45, 0, t * 0.03 * (i % 2 ? -1 : 1), t * 0.03 * (i % 2 ? -1 : 1) + Math.PI * 1.6);
        ctx.stroke();
    }
    const glow = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, 40);
    glow.addColorStop(0, 'rgba(255, 255, 255, 0.6)');
    glow.addColorStop(1, 'rgba(63, 246, 255, 0)');
    ctx.globalAlpha = 1;
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.ellipse(p.x, p.y, 40, 18, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
}

// Piso de uma sala (Praça Neon ou Telhado), desenhado uma vez numa imagem com M de folga em volta
function renderRoomFloor(room, M) {
    const canvasRoom = document.createElement('canvas');
    canvasRoom.width = room.w + M * 2;
    canvasRoom.height = room.h + M * 2;
    const g = canvasRoom.getContext('2d');
    const savedArena = arena, savedState = mapState;
    arena = { left: M, top: M, right: M + room.w, bottom: M + room.h };
    mapState = { ...savedState, puddles: [] }; // o piso do Telhado desenha as poças do mapa: aqui não há
    if (room.style === 'rooftop') renderRooftopFloor(g);
    else if (room.style === 'web') renderWebFloor(g);
    else if (room.style === 'cathouse') renderCatHouseFloor(g);
    else if (room.style === 'mountain') renderMountainFloor(g); // montanha.js
    else if (room.style === 'rot') renderRotFloor(g); // podridao.js
    else renderPlazaFloor(g);
    arena = savedArena;
    mapState = savedState;
    // Só a sala e o brilho da mureta: o resto fica transparente (aparece a cidade lá embaixo)
    const keep = ROOM_WALL + 14;
    g.globalCompositeOperation = 'destination-in';
    g.shadowBlur = 0;
    g.fillStyle = '#000'; // opaco: o que estava antes era um degradê transparente e apagava tudo
    g.fillRect(M - keep, M - keep, room.w + keep * 2, room.h + keep * 2);
    return canvasRoom;
}

// Cidade vista de cima, lá embaixo: quarteirões escuros com janelas e letreiros acesos (repete como textura)
function makeCityVoid() {
    const size = 512;
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d');
    const r = seeded(77);
    g.fillStyle = '#04020a';
    g.fillRect(0, 0, size, size);
    for (let i = 0; i < 28; i++) {
        const x = r() * size, y = r() * size, w = 30 + r() * 70, h = 30 + r() * 70;
        g.fillStyle = `rgba(${20 + r() * 20}, ${14 + r() * 14}, ${40 + r() * 30}, 0.9)`;
        g.fillRect(x, y, w, h);
        for (let k = 0; k < 8; k++) {
            const color = ['255, 77, 255', '0, 255, 255', '255, 210, 63'][Math.floor(r() * 3)];
            g.fillStyle = `rgba(${color}, ${0.15 + r() * 0.3})`;
            g.fillRect(x + r() * (w - 4), y + r() * (h - 4), 3, 3);
        }
    }
    // ruas com faróis
    g.strokeStyle = 'rgba(255, 180, 90, 0.08)';
    g.lineWidth = 6;
    for (let k = 0; k < 4; k++) { const y = r() * size; g.beginPath(); g.moveTo(0, y); g.lineTo(size, y); g.stroke(); }
    return c;
}

// --- Barra de cima e camadas por cima ---
function updateDistrictBar() {
    const d = district;
    if (!d || !d.bar) return;
    const left = fightRoomsLeft();
    const cash = `💰 ${d.credits}¢`;
    const mobs = fighters.filter(f => f.isMob && alive(f)).length + d.spawns.length + d.groups.reduce((n, g) => n + g.length, 0);
    const boss = isBossFloor(d.floor);
    const floor = `ANDAR ${d.floor}/${DISTRICT_FLOORS}`;
    const what = !d.current ? '' : d.current.type === 'final' ? (boss ? 'CHEFE' : 'SALA FINAL') : d.current.type === 'elite' ? 'ELITE' : `ONDA ${Math.max(1, d.wave)}/${d.waves}`;
    const world = `${DISTRICT_WORLDS[d.world].name} ${(d.floor - 1) % FLOORS_PER_WORLD + 1}/${FLOORS_PER_WORLD}`;
    const goal = d.portal ? 'portal aberto!' : `${boss ? '👑 chefe' : '⚑ saída'}${left ? ` · ${left} ${left > 1 ? 'salas' : 'sala'} sem limpar` : ''}`;
    const text = d.phase === 'fight'
        ? `🏙️ ${floor} · ${what} · ${mobs} inimigos · ${cash}`
        : d.phase === 'floorClear'
            ? (d.floor >= DISTRICT_FLOORS ? `🏙️ ${floor} · DISTRITO LIVRE!` : `🏙️ ${floor} LIMPO · entrem no portal · ${cash}`)
            : `🏙️ ${floor} · ${world} · ${goal} · ${cash}`;
    if (text !== d.barText) { d.bar.innerText = text; d.barText = text; }
}

// No chão (antes dos lutadores): avisos de onde os inimigos vão nascer
function drawDistrictGround() {
    const d = district;
    if (!d) return;
    drawStations();
    for (const w of d.webs) drawWebPatch(w);
    drawEliteHazards();
    drawBossHazards();
    for (const f of fighters) if (f.isElite && !f.isDead) f.drawWarnings();
    for (const c of d.chips) drawChip(c);
    for (const c of d.capsules) drawCapsule(c);
    const t = d.steps;
    for (const s of d.spawns) {
        const k = 1 - Math.min(1, s.t / ROOM_SPAWN_WARN);
        ctx.save();
        ctx.globalAlpha = 0.35 + 0.4 * k;
        ctx.strokeStyle = '#ff3b6b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(s.x, s.y, 8 + 12 * k, (8 + 12 * k) * 0.4, 0, 0, Math.PI * 2);
        ctx.stroke();
        if (t % 16 < 10) {
            ctx.fillStyle = '#ff3b6b';
            ctx.font = 'bold 14px Orbitron, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('!', s.x, s.y - 6);
        }
        ctx.restore();
    }
}

// Por cima de tudo: cargas de dash, minimapa e o escurecer entre os andares
function drawDistrictOverlay() {
    const d = district;
    if (!d) return;
    drawSparkChainFallback();
    drawPets();
    for (const f of fighters) {
        if (f.isMob || !alive(f) || f.dashCharges === undefined) continue;
        const charges = f.dashMax || DASH_CHARGES;
        if (f.districtShield > 0) {
            // Escudo do Bruto: bolha ciano em volta
            ctx.save();
            ctx.globalAlpha = 0.35 + 0.15 * Math.sin(d.steps * 0.2);
            ctx.strokeStyle = '#3ff6ff';
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.ellipse(f.x, f.chestY, 26, 34, 0, 0, Math.PI * 2); ctx.stroke();
            ctx.restore();
        }
        for (let i = 0; i < charges; i++) {
            const full = i < f.dashCharges;
            const part = !full && i === f.dashCharges ? f.dashRecharge / DASH_RECHARGE : 0;
            ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
            ctx.fillRect(f.x - 15 + i * 16, f.y + 10, 14, 4);
            ctx.fillStyle = full ? TEAM_COLORS[f.team] : 'rgba(255, 255, 255, 0.35)';
            ctx.fillRect(f.x - 14 + i * 16, f.y + 11, 12 * (full ? 1 : part), 2);
        }
    }
    drawVendorsOverlay();
    drawGuiltyMarks();
    for (const p of d.prompts || []) drawPrompt(...p);
    drawMinimap();
    if (!courtSession) drawCourtVerdict(); // a sentença do Cangeras ainda na tela depois que a luta volta
    if (d.fade > 0) {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.fillStyle = `rgba(5, 3, 12, ${d.fade})`;
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);
        ctx.restore();
    }
}

// Minimapa no canto de cima, à direita: salas já vistas e as vizinhas delas, passarelas e os jogadores
function drawMinimap() {
    const d = district;
    const cell = Math.round(Math.min(60, canvasWidth * 0.045));
    const w = cell * FLOOR_COLS, h = Math.round(cell * FLOOR_ROWS * (CELL_Y / CELL_X) * 1.25);
    const x0 = canvasWidth - w - 16, y0 = 16;
    const sx = w / (FLOOR_COLS * CELL_X), sy = h / (FLOOR_ROWS * CELL_Y);
    const mx = x => x0 + (x - FLOOR_MARGIN) * sx;
    const my = y => y0 + (y - FLOOR_MARGIN) * sy;
    // A sala final aparece desde o começo do andar: é o objetivo (o caminho até ela, o grupo descobre)
    const known = r => r.visited || r.type === 'final' || r.links.some(c => (c.a === r ? c.b : c.a).visited);
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = 'rgba(8, 6, 20, 0.75)';
    ctx.fillRect(x0 - 8, y0 - 8, w + 16, h + 16);
    ctx.strokeStyle = 'rgba(255, 179, 71, 0.6)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x0 - 8, y0 - 8, w + 16, h + 16);
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(63, 246, 255, 0.5)';
    for (const c of d.corridors) {
        if (!c.a.visited && !c.b.visited) continue;
        ctx.beginPath(); ctx.moveTo(mx(c.a.cx), my(c.a.cy)); ctx.lineTo(mx(c.b.cx), my(c.b.cy)); ctx.stroke();
    }
    // Cada sala com cor e marca: limpa (verde, ✓), em luta (vermelha, !), ainda não explorada (cinza tracejado, ?),
    // início (⌂) e final (☠, ou ◎ com o portal aberto). A sala onde o grupo está ganha um contorno ciano piscando.
    const pulse = 0.55 + 0.45 * Math.sin(d.steps * 0.15);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const r of d.rooms) {
        if (!known(r)) continue;
        const rx = mx(r.x0), ry = my(r.y0), rw = r.w * sx, rh = r.h * sy;
        const fighting = r === d.current && d.locked;
        const look = fighting ? { fill: 'rgba(255, 59, 107, 0.45)', line: '#ff3b6b', mark: '!', color: '#ffd0da' }
            : r.cleared ? { fill: 'rgba(109, 255, 138, 0.28)', line: '#6dff8a', mark: r.type === 'start' ? '⌂' : '✓', color: '#c8ffd4' }
            : { fill: 'rgba(60, 60, 90, 0.5)', line: '#7a7a9a', mark: '?', color: '#9a9ab8', dashed: true };
        if (r.type === 'final') Object.assign(look, { mark: d.portal ? '◎' : isBossFloor(d.floor) ? '👑' : '⚑', color: d.portal ? '#ffd23f' : '#ffb347', line: r.cleared ? look.line : '#ffb347' });
        if (r.type === 'elite' && !r.cleared && !fighting) Object.assign(look, { fill: 'rgba(255, 140, 40, 0.3)', line: '#ffb347', mark: '⚔', color: '#ffb347', dashed: !r.visited });
        if (r.type === 'start') Object.assign(look, { fill: 'rgba(255, 210, 63, 0.25)', line: '#ffd23f', mark: '$', color: '#ffe9a0' }); // os vendedores
        ctx.fillStyle = look.fill;
        ctx.fillRect(rx, ry, rw, rh);
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = look.line;
        if (look.dashed) ctx.setLineDash([3, 3]);
        ctx.strokeRect(rx + 0.5, ry + 0.5, rw - 1, rh - 1);
        ctx.setLineDash([]);
        if (r === d.current) {
            ctx.strokeStyle = `rgba(63, 246, 255, ${pulse})`;
            ctx.lineWidth = 2.5;
            ctx.strokeRect(rx - 2, ry - 2, rw + 4, rh + 4);
        }
        ctx.fillStyle = look.color;
        ctx.font = `bold ${Math.max(9, Math.round(rh * 0.6))}px sans-serif`;
        ctx.fillText(look.mark, rx + rw / 2, ry + rh / 2 + 1);
    }
    for (const f of fighters) {
        if (f.isMob || !alive(f)) continue;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(mx(f.x), my(f.y), 3, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
}

// =====================================================================
// Créditos e vendedores
// =====================================================================
// Todo inimigo derrotado solta créditos (chips dourados, puxados por quem passa perto) para o caixa do grupo.
// Os vendedores ficam na sala inicial de cada andar (vendedores.js). Para comprar, o jogador para na frente do
// item e aperta o botão de golpe (o aviso aparece embaixo, com a tecla de quem está mais perto).
const CHIP_VALUE = { zombie: 1, minirobot: 2, webspider: 2, catlady: 2, stonegolem: 2 }; // créditos por inimigo (o resto vale 1)
const CHIP_LIFE = 900;          // some depois de 15 s
const CHIP_MAGNET = 140;
const STATION_REACH = 50;       // distância para comprar

// Bancas dos vendedores (montadas com o andar, na sala inicial)
function setupStations() {
    const d = district;
    d.stations = [];
    setupVendors(d.start);
}

// Botão de golpe na frente de um item: compra e não solta o golpe. Devolve true se usou o botão.
function districtInteract(f) {
    const d = district;
    if (!d || !d.stations || d.phase === 'fight' || !alive(f)) return false;
    const st = d.stations.filter(s => !s.sold && Math.hypot(s.x - f.x, s.y - f.y) < STATION_REACH)
        .sort((a, b) => Math.hypot(a.x - f.x, a.y - f.y) - Math.hypot(b.x - f.x, b.y - f.y))[0];
    if (!st) return false;
    return buyFromVendor(f, st);
}

// Equilíbrio do Distrito Zero (o PvP não muda): os kits foram feitos para lutar contra 1-3 pessoas, não contra
// salas cheias. Quem bate em um alvo só (ou cura) ganha mais dano contra os inimigos do distrito, e nenhum golpe
// tira mais que uma parte da vida de um inimigo comum, para uma ultimate em área não limpar a sala sozinha.
// Os números saíram de medir quanto tempo cada boneco leva para limpar uma sala (alvo: ~40 s).
const DISTRICT_TUNING = {
    hitCap: 0.5, // um golpe tira no máximo metade da vida de um inimigo comum (elites e chefes não têm limite)
    damage: {
        zarek: 3.4, vex: 3.0, celestia: 2.8, flora: 2.8, akane: 2.6, nyx: 2.6, fenris: 2.8, jack: 2.0, kenji: 1.9,
        coleone: 1.7, aegis: 1.6, anchor: 1.6, cangeras: 1.5, roxy: 1.4, kaze: 1.3, rhino: 1.25, tessa: 1.25,
        mamba: 1.2, sina: 1.2, spark: 0.8, hades: 0.85, gear: 0.7,
    },
};

// Dano de um jogador num inimigo do distrito, já com o ajuste do boneco e o limite por golpe
function districtTunedDamage(target, amount, attacker) {
    let mult = DISTRICT_TUNING.damage[attacker.characterType] || 1;
    // Os cortes (Gear, Hades, Spark) são para limpar salas cheias: contra elites, chefes e torres o dano é o normal
    if (mult < 1 && (target.isElite || target.isPylon)) mult = 1;
    amount *= mult;
    // Molhado (água do Sharker): eletricidade machuca mais
    if (target.wetTimer > 0 && WET_ELECTRIC.includes(attacker.characterType)) amount *= WET_ELECTRIC_BONUS;
    // Culpado no tribunal do Cangeras: leva mais dano de todo mundo
    if (target.guiltyUntil > district.steps) amount *= 1 + COURT_GUILTY_BONUS;
    if (!target.isElite) amount = Math.min(amount, target.maxHealth * DISTRICT_TUNING.hitCap);
    return amount;
}

// Choque do Spark no distrito: a corrente pula do alvo principal para até 2 inimigos perto dele (um puxando o
// outro, em cadeia). Os elos extras levam parte do dano do choque e também ficam lentos. No PvP continua um alvo só.
const SPARK_CHAIN_EXTRA = 2;     // inimigos a mais presos na corrente
const SPARK_CHAIN_HOP = 170;     // distância máxima de um elo da corrente para o próximo
const SPARK_CHAIN_SPLASH = 0.6;  // parte do dano do choque que os elos extras levam

// Monta a cadeia a partir do alvo principal: cada elo pega o inimigo mais perto do elo anterior
function sparkChainLinks(spark, main) {
    const links = [];
    let from = main;
    const pool = enemiesOf(spark).filter(e => e !== main && !e.isInsideOpponent && !e.shielded);
    for (let i = 0; i < SPARK_CHAIN_EXTRA; i++) {
        let best = null, bestD = SPARK_CHAIN_HOP;
        for (const e of pool) {
            if (links.includes(e)) continue;
            const dd = distance(from, e);
            if (dd < bestD) { best = e; bestD = dd; }
        }
        if (!best) break;
        links.push(best);
        from = best;
    }
    return links;
}

const sparkSpecialBase = Fighter.prototype.handleSparkSpecial;
Fighter.prototype.handleSparkSpecial = function () {
    if (!match.district || !this.isChannelingSpecial) return sparkSpecialBase.call(this);
    // Preso na Matriarca com escudo (a torre de antes caiu): o choque pula para uma torre ou outro inimigo perto
    if (this.channelTarget && this.channelTarget.shielded) {
        const free = enemiesOf(this).filter(e => !e.shielded && !(e.spawnTimer > 0) && distance(this, e) <= SPARK_CHAIN_RANGE)
            .sort((a, b) => distance(this, a) - distance(this, b))[0];
        if (free) this.channelTarget = free;
    }
    const damage = this.channelingDamage; // o choque base dobra o dano depois de bater; os elos usam o valor de antes
    sparkSpecialBase.call(this);
    const main = this.channelTarget;
    if (!this.isChannelingSpecial || !alive(main)) { clearSparkChain(this); return; }
    const links = sparkChainLinks(this, main);
    this.sparkChain = [main, ...links];
    for (const e of links) e.slowTimer = Math.max(e.slowTimer, 2);
    if (this.channelingTick > 0 && this.channelingTick % 60 === 0) {
        for (const e of links) {
            e.takeDamage(damage * SPARK_CHAIN_SPLASH, {}, this);
            if (window.pixelFx) pixelFx.spawn('zap-hit', { x: e.x, y: e.chestY, flip: main.x > e.x, scale: 1.2 });
        }
    }
    updateSparkChainFx(this);
};

const sparkStopBase = Fighter.prototype.stopChanneling;
Fighter.prototype.stopChanneling = function () {
    clearSparkChain(this);
    return sparkStopBase.call(this);
};

// Raios extras (pixelfx) entre os elos da corrente; o que perde o elo estoura e some
function updateSparkChainFx(spark) {
    if (!window.pixelFx) return;
    const chain = spark.sparkChain;
    spark.sparkChainFx = spark.sparkChainFx || [];
    const fx = spark.sparkChainFx;
    for (let i = fx.length - 1; i >= 0; i--) {
        const k = chain.indexOf(fx[i].victim);
        if (k < 1 || chain[k - 1] !== fx[i].from) { stopChainBeam(fx[i]); fx.splice(i, 1); }
    }
    for (let k = 1; k < chain.length; k++) {
        const from = chain[k - 1], victim = chain[k];
        if (fx.some(l => l.victim === victim)) continue;
        const link = { from, victim, beam: null, body: null };
        link.beam = pixelFx.spawn('spark-beam', {
            x: from.x, y: from.chestY, seed: Math.floor(Math.random() * 1000),
            follow: e => {
                e.x = from.x; e.y = from.chestY;
                e.fx.options.to = [(victim.x - e.x) / 2, (victim.chestY - e.y) / 2];
                e.fx.options.level = Math.max(0, Math.round(Math.log2(spark.channelingDamage / SPARK_CHAIN_START_DAMAGE)) - 1);
            },
        });
        link.body = pixelFx.spawn('electrified', {
            x: victim.x, y: victim.y, scale: 1, actor: fxActor(victim), seed: Math.floor(Math.random() * 1000),
            follow: e => { e.x = victim.x; e.y = fxFeetY(victim); e.flip = victim.facing < 0; },
        });
        fx.push(link);
    }
}

function stopChainBeam(link) {
    link.beam.fx.options.broken = true;
    link.beam.follow = null;
    link.beam.stop();
    link.body.stop();
}

function clearSparkChain(spark) {
    if (spark.sparkChainFx) spark.sparkChainFx.forEach(stopChainBeam);
    spark.sparkChainFx = null;
    spark.sparkChain = null;
}

// Sem a pixelfx: a corrente de ⚡ antiga também entre os elos
function drawSparkChainFallback() {
    if (window.pixelFx) return;
    for (const f of fighters) {
        if (!alive(f) || !f.isChannelingSpecial || !f.sparkChain) continue;
        for (let k = 1; k < f.sparkChain.length; k++) {
            if (alive(f.sparkChain[k - 1]) && alive(f.sparkChain[k])) drawLightningChain(f.sparkChain[k - 1], f.sparkChain[k]);
        }
    }
}

// Dano nos inimigos com o ajuste do distrito; o Escudo (do Bruto) absorve antes da vida
const fighterLoseHealthBase = Fighter.prototype.loseHealth;
Fighter.prototype.loseHealth = function (amount, attacker) {
    if (match.district && this.isMob && amount > 0 && attacker && !attacker.isMob) amount = districtTunedDamage(this, amount, attacker);
    if (this.districtShield > 0 && amount > 0) {
        const absorbed = Math.min(this.districtShield, amount);
        this.districtShield -= absorbed;
        amount -= absorbed;
        if (this.districtShield <= 0) floatingTexts.push(new FloatingText(this.x, this.y - this.height - 16, 'ESCUDO QUEBROU', '#3ff6ff'));
        if (amount <= 0) return;
    }
    return fighterLoseHealthBase.call(this, amount, attacker);
};

// Tecla de golpe de cada jogador (para o aviso dos vendedores)
function interactKey(f) {
    if (f.onPhone) return 'SOCO';
    if (f.gamepadIndex !== null) return '□';
    const key = f.keymap && f.keymap.punch && f.keymap.punch[0];
    return key ? key.toUpperCase() : 'J';
}

// --- Créditos ---
function dropChips(mob) {
    const d = district;
    const confiscated = d.confiscateUntil > d.steps || !!(courtSession && courtSession.district); // confisco do Cangeras: em dobro
    const value = (mob.chipValue || CHIP_VALUE[mob.characterType] || 1) * (confiscated ? 2 : 1);
    for (let i = 0; i < value; i++) {
        const a = Math.random() * Math.PI * 2;
        d.chips.push({ x: mob.x, y: mob.y, vx: Math.cos(a) * 2.5, vy: Math.sin(a) * 1.5, life: CHIP_LIFE, hop: 0, confiscated });
    }
}

function updateChips() {
    const d = district;
    for (const c of d.chips) {
        c.life--;
        c.hop++;
        c.x += c.vx; c.y += c.vy;
        c.vx *= 0.88; c.vy *= 0.88;
        let near = null, nearD = Infinity;
        for (const f of fighters) {
            if (f.isMob || !alive(f)) continue;
            const dd = Math.hypot(f.x - c.x, f.y - c.y);
            if (dd < nearD) { near = f; nearD = dd; }
        }
        if (!near) continue;
        if (nearD < 22) { d.credits++; c.life = 0; d.chipSound = (d.chipSound || 0) + 1; }
        else if (nearD < CHIP_MAGNET) {
            const k = Math.min(1, 8 / nearD);
            c.x += (near.x - c.x) * k;
            c.y += (near.y - c.y) * k;
        }
    }
    d.chips = d.chips.filter(c => c.life > 0);
    // Um tilintar por vez (pegar 10 chips juntos não vira 10 sons)
    if (d.chipSound && d.steps % 6 === 0) { sfx.play('menu_move'); d.chipSound = 0; }
}

function drawChip(c) {
    if (c.life < 120 && Math.floor(c.life / 6) % 2 === 0) return;
    const lift = c.hop < 14 ? Math.sin((c.hop / 14) * Math.PI) * 12 : 2 + Math.sin(c.hop * 0.12) * 1.5;
    const x = c.x, y = c.y - 6 - lift;
    ctx.fillStyle = '#7a5a10';
    ctx.fillRect(x - 4, y - 3, 8, 7);
    ctx.fillStyle = '#ffd23f';
    ctx.fillRect(x - 3, y - 3, 6, 5);
    ctx.fillStyle = '#fff6c8';
    ctx.fillRect(x - 2, y - 2, 2, 2);
    if (c.confiscated && c.hop % 24 < 12) { // confiscado pelo Cangeras: brilho piscando
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x + 3, y - 8, 1, 5); ctx.fillRect(x + 1, y - 6, 5, 1);
    }
}

// --- Desenho: o lugar de parar na frente de cada item (o balcão e o vendedor vão com os obstáculos) ---
function drawStations() {
    const d = district;
    d.prompts = []; // avisos de compra: desenhados por cima de todos (drawDistrictOverlay)
    if (!d.stations) return;
    const players = fighters.filter(f => !f.isMob && alive(f));
    for (const s of d.stations) {
        const near = players.filter(f => Math.hypot(f.x - s.x, f.y - s.y) < STATION_REACH + 30)
            .sort((a, b) => Math.hypot(a.x - s.x, a.y - s.y) - Math.hypot(b.x - s.x, b.y - s.y))[0];
        drawVendorSpot(s, near);
    }
}

// Aviso de compra: a tecla e o que o item faz
function drawPrompt(x, y, title, desc) {
    ctx.save();
    ctx.font = 'bold 13px Orbitron, sans-serif';
    const w = Math.max(ctx.measureText(title).width, desc.length * 6.2) + 20;
    ctx.fillStyle = 'rgba(8, 6, 20, 0.88)';
    ctx.fillRect(x - w / 2, y - 18, w, 38);
    ctx.strokeStyle = '#ffd23f';
    ctx.lineWidth = 1;
    ctx.strokeRect(x - w / 2, y - 18, w, 38);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(title, x, y - 6);
    ctx.font = '11px sans-serif';
    ctx.fillStyle = '#c8c8d8';
    ctx.fillText(desc, x, y + 10);
    ctx.restore();
}

// =====================================================================
// Sala de elite
// =====================================================================
// Uma por andar (duas a partir do andar 3), de preferência num galho lateral. Ao entrar, as barreiras fecham e
// a elite do estilo da sala surge no meio (Abominação na Praça, Sentinela no Telhado) com uma escolta pequena;
// com metade da vida ela chama mais um grupo. A barra de vida dela fica no alto da tela. Ao cair, solta uma
// cápsula grande (cura 30%) e um monte de créditos.
const ELITE_ESCORT = 3;          // inimigos comuns junto (mais 2 por jogador a mais)
const ELITE_CALL_AT = 0.5;       // com metade da vida, chama mais um grupo
const ELITE_REWARD_CREDITS = [30, 40];
const BIG_CAPSULE_HEAL = 0.3;
const TOXIC_RADIUS = 70, TOXIC_LIFE = 360, TOXIC_TICK = 20, TOXIC_DAMAGE = 6;
const ELITE_EXPLOSION = { radius: 140, warn: 60, damage: 40 };

// Começo da luta numa sala de elite (chamado pelo lockRoom)
function startEliteFight(room, humans) {
    const d = district;
    const kind = ELITE_BY_STYLE[room.style] || 'abomination';
    const ids = Object.keys(ELITE_MODIFIERS).sort(() => Math.random() - 0.5);
    const mods = ids.slice(0, d.floor > 2 * FLOORS_PER_WORLD ? 2 : 1); // no último mundo, dois modificadores
    d.waves = 1;
    d.wave = 1;
    d.waveSize = ELITE_ESCORT + 2 * (humans - 1);
    d.groups = [Array.from({ length: d.waveSize }, pickEnemyKind)];
    d.spawns = [{ x: room.cx, y: room.cy - 30, kind, elite: true, mods, t: ROOM_SPAWN_WARN + 20 }];
    d.eliteCalled = false;
    d.elite = null;
}

// O aviso no chão virou a elite
function spawnElite(s) {
    const d = district;
    const humans = fighters.filter(f => !f.isMob).length;
    const e = new EliteEnemy(s.kind, s.x, s.y, d.eliteScale, s.mods, humans);
    fighters.push(e);
    d.elite = e;
    screenShake = Math.max(screenShake, 8);
    sfx.play('boss_roar');
    buildEliteBar(e);
}

// Durante a luta: com metade da vida, a elite chama reforço
function updateEliteFight() {
    const d = district;
    const e = d.elite;
    if (!e || e.isDead || d.eliteCalled || e.health > e.maxHealth * ELITE_CALL_AT) return;
    d.eliteCalled = true;
    d.groups.push(Array.from({ length: 4 }, pickEnemyKind));
    releaseGroup();
    floatingTexts.push(new FloatingText(e.x, e.y - e.height - 10, 'REFORÇOS!', '#ff3b6b'));
}

// A elite caiu: recompensa (e, se for Explosiva, a última explosão)
function onEliteDown(e) {
    const d = district;
    if (e.mods.includes('explosive')) addEliteBlast(e.x, e.y, ELITE_EXPLOSION.radius, ELITE_EXPLOSION.warn, ELITE_EXPLOSION.damage, null, '#ff8a2a');
    const a = Math.random() * Math.PI * 2;
    d.capsules.push({ x: e.x, y: e.y, vx: Math.cos(a) * 2, vy: Math.sin(a), life: CAPSULE_LIFE * 2, hop: 0, heal: BIG_CAPSULE_HEAL, big: true });
    const credits = ELITE_REWARD_CREDITS[0] + Math.floor(Math.random() * (ELITE_REWARD_CREDITS[1] - ELITE_REWARD_CREDITS[0] + 1));
    for (let i = 0; i < credits; i++) {
        const b = Math.random() * Math.PI * 2, sp = 2 + Math.random() * 4;
        d.chips.push({ x: e.x, y: e.y, vx: Math.cos(b) * sp, vy: Math.sin(b) * sp * 0.6, life: CHIP_LIFE, hop: Math.floor(Math.random() * 6) });
    }
    announcer.call(e.isDistrictBoss ? 'BOSS DOWN!' : 'ELITE DOWN!', { color: '#ffd23f', priority: 3, sub: e.name.toUpperCase() });
    if (e.isDistrictBoss) { d.eggs = []; d.yarns = []; } // ovos não chocam e os novelos param
    removeEliteBar();
    d.elite = null;
}

// --- Perigos que a elite deixa: explosões marcadas no chão (mísseis, Explosiva) e a poça tóxica ---
function addEliteBlast(x, y, radius, warn, damage, source, color) {
    const d = district;
    if (!d) return;
    x = Math.max(arena.left, Math.min(arena.right, x));
    y = Math.max(arena.top, Math.min(arena.bottom, y));
    d.blasts.push({ x, y, radius, t: warn, max: warn, damage, source, color, boom: 0 });
}

function addToxicPool(x, y) {
    const d = district;
    if (d) d.toxic.push({ x, y, life: TOXIC_LIFE });
}

function updateEliteHazards() {
    const d = district;
    for (const b of d.blasts) {
        if (b.boom > 0) { b.boom--; continue; }
        if (--b.t > 0) continue;
        b.boom = 14;
        for (const p of fighters) {
            if (p.isMob || !alive(p) || Math.hypot(p.x - b.x, (p.y - b.y) * 1.6) > b.radius + p.radius) continue;
            const defended = p.takeDamage(Math.round(b.damage), { sound: 'hit_heavy' }, b.source && alive(b.source) ? b.source : null);
            if (!defended) p.push(directionTo(b, p), 6);
        }
        screenShake = Math.max(screenShake, 6);
        sfx.play('explosion');
        for (let i = 0; i < 14; i++) particles.push(new Particle(b.x + (Math.random() - 0.5) * 30, b.y - 10, i % 2 ? b.color : '#fff1c0', 0, { x: (Math.random() - 0.5) * 6, y: -Math.random() * 4 }));
    }
    d.blasts = d.blasts.filter(b => b.t > 0 || b.boom > 0);
    for (const pool of d.toxic) {
        pool.life--;
        for (const p of fighters) {
            if (p.isMob || !alive(p) || Math.hypot(p.x - pool.x, (p.y - pool.y) * 2.2) > TOXIC_RADIUS) continue;
            p.slowTimer = Math.max(p.slowTimer, 10); // gruda: anda devagar
            if (pool.life % TOXIC_TICK === 0) p.loseHealth(TOXIC_DAMAGE, null);
        }
    }
    d.toxic = d.toxic.filter(p => p.life > 0);
}

function drawEliteHazards() {
    const d = district;
    const t = d.steps;
    for (const pool of d.toxic) {
        const fade = Math.min(1, pool.life / 40);
        ctx.save();
        ctx.globalAlpha = fade;
        ctx.fillStyle = 'rgba(90, 200, 60, 0.35)';
        ctx.beginPath(); ctx.ellipse(pool.x, pool.y, TOXIC_RADIUS, TOXIC_RADIUS * 0.45, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(160, 255, 90, 0.5)';
        for (let i = 0; i < 4; i++) {
            const a = t * 0.03 + i * 1.6;
            ctx.beginPath(); ctx.arc(pool.x + Math.cos(a) * 34, pool.y + Math.sin(a) * 12, 3 + (i % 2), 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
    }
    for (const b of d.blasts) {
        ctx.save();
        if (b.boom > 0) {
            const k = 1 - b.boom / 14;
            ctx.globalAlpha = 1 - k;
            ctx.fillStyle = b.color;
            ctx.beginPath(); ctx.ellipse(b.x, b.y, b.radius * (0.6 + 0.5 * k), b.radius * 0.45 * (0.6 + 0.5 * k), 0, 0, Math.PI * 2); ctx.fill();
        } else {
            const k = 1 - b.t / b.max;
            ctx.strokeStyle = hexAlpha(b.color, 0.85);
            ctx.fillStyle = hexAlpha(b.color, 0.12);
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.ellipse(b.x, b.y, b.radius, b.radius * 0.45, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = hexAlpha(b.color, 0.35);
            ctx.beginPath(); ctx.ellipse(b.x, b.y, b.radius * k, b.radius * 0.45 * k, 0, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
    }
}

// --- Barra de vida da elite, no alto da tela ---
function buildEliteBar(e) {
    removeEliteBar();
    const bar = makeEl('div', 'training-bar elite-bar', document.getElementById('game-container'));
    const name = makeEl('span', 'elite-name', bar);
    name.innerText = `${e.isDistrictBoss ? '👑' : '⚔'} ${e.name.toUpperCase()}`;
    const mods = makeEl('span', 'elite-mods', bar);
    e.mods.forEach(id => {
        const tag = makeEl('span', 'elite-mod', mods);
        tag.innerText = ELITE_MODIFIERS[id].name;
        tag.title = ELITE_MODIFIERS[id].desc;
        tag.style.setProperty('--mod-color', ELITE_MODIFIERS[id].color);
    });
    const hp = makeEl('div', 'elite-hp', bar);
    const fill = makeEl('div', 'elite-hp-fill', hp);
    const armor = makeEl('div', 'elite-armor-fill', hp);
    district.eliteBar = { bar, fill, armor };
}

function updateEliteBar() {
    const d = district;
    const b = d.eliteBar, e = d.elite;
    if (!b || !e) return;
    setIfChanged(b.fill.style, 'width', `${Math.max(0, e.health / e.maxHealth) * 100}%`);
    setIfChanged(b.armor.style, 'width', `${Math.max(0, e.armor / (e.maxHealth * 0.25)) * 100}%`);
}

function removeEliteBar() {
    const d = district;
    if (d && d.eliteBar) { d.eliteBar.bar.remove(); d.eliteBar = null; }
}

// =====================================================================
// Sala do chefe (a sala final dos mundos que têm chefe)
// =====================================================================
// Sem ondas: o chefe surge no meio da sala. Com metade da vida ele chama reforço (como a elite) e fica mais
// rápido. Usa a mesma barra no alto e a mesma recompensa da elite; ao cair, a sala fica limpa e o portal abre.

// Inimigo comum sorteado conforme o mundo do andar (na Neon City, a parte de robôs cresce a cada sala)
function pickEnemyKind() {
    const d = district;
    const mix = DISTRICT_WORLDS[d.world].enemies;
    if (!mix) return Math.random() < d.robotShare ? 'minirobot' : 'zombie';
    let r = Math.random();
    for (const [kind, share] of Object.entries(mix)) {
        if ((r -= share) <= 0) return kind;
    }
    return Object.keys(mix)[0];
}

function startBossFight(room, kind) {
    const d = district;
    d.waves = 1;
    d.wave = 1;
    d.waveSize = 4;
    d.groups = [];
    d.spawns = [{ x: room.cx, y: room.cy - 30, kind, boss: true, t: ROOM_SPAWN_WARN + 30 }];
    d.eliteCalled = false;
    d.elite = null;
}

function spawnBoss(s) {
    const d = district;
    const humans = fighters.filter(f => !f.isMob).length;
    const boss = makeDistrictBoss(s.kind, s.x, s.y, d.eliteScale, humans);
    fighters.push(boss);
    d.elite = boss;
    screenShake = Math.max(screenShake, 12);
    sfx.play('boss_roar');
    buildEliteBar(boss);
}

// =====================================================================
// Tribunal do Cangeras no distrito (no PvP continua o de specials.js)
// =====================================================================
// A pena do PvP (sem ultimate e sem energia) não pega em ninguém aqui: inimigo não tem energia. No distrito o
// julgamento é coletivo e mais curto. Cada martelada solta uma onda em volta do Cangeras, que machuca e empurra
// os inimigos perto. O réu (a elite ou o chefe, se houver; senão quem mais bateu no grupo) sai CULPADO: atordoado e
// levando mais dano por um tempo. E vem o confisco de bens: quem cair logo depois solta o dobro de créditos.
const COURT_D_FREEZE = 90;                  // 1,5 s com a luta congelada (no PvP são 3 s)
const COURT_D_GAVELS = [22, 44, 66];        // quando cada martelada bate
const COURT_WAVE = { rx: 230, ry: 130, damage: 24, push: 7, life: 22 };
const COURT_GUILTY = 480, COURT_GUILTY_BONUS = 0.4; // 8 s levando +40% de dano
const COURT_STUN = 90;                      // 1,5 s atordoado (chefe: metade)
const COURT_CONFISCATE = 600;               // 10 s de créditos em dobro, contando da volta da luta
const COURT_VERDICT_SHOW = 150;             // a sentença fica na tela mais um pouco depois que a luta volta

const courtOpenBase = Fighter.prototype.openCourt;
Fighter.prototype.openCourt = function () {
    if (!match.district || !district) return courtOpenBase.call(this);
    this.isAttacking = false;
    if (courtSession || this.energy < CANGERAS_COURT_COST || this.specialCooldown > 0) return;
    const foes = fighters.filter(f => f.isMob && alive(f) && !(f.spawnTimer > 0) && !f.isPylon);
    const near = (a, b) => distance(this, a) - distance(this, b);
    const accused = foes.filter(f => f.isElite).sort(near)[0] || foes.sort((a, b) => b.stats.dealt - a.stats.dealt || near(a, b))[0];
    if (!accused) return; // sala vazia: nem abre (e não gasta)
    this.energy -= CANGERAS_COURT_COST;
    this.specialCooldown = CANGERAS_COURT_COOLDOWN;
    this.courtPose = 'special';
    courtSession = { judge: this, accused, dealt: Math.round(accused.stats.dealt), t: 0, district: true, waves: [] };
    district.confiscateUntil = district.steps + COURT_CONFISCATE; // os passos do distrito param durante o tribunal
    district.verdict = null;
    screenShake = 0;
    sfx.play('court_open');
};

const courtUpdateBase = updateCourt;
updateCourt = function () {
    const c = courtSession;
    if (!c.district) return courtUpdateBase();
    const { judge, accused } = c;
    c.t++;
    screenShake = screenShake > 0.3 ? screenShake * 0.8 : 0;
    for (const w of c.waves) w.t++;
    if (COURT_D_GAVELS.includes(c.t)) {
        c.knocks = (c.knocks || 0) + 1;
        c.knock = 10;
        judge.courtPose = 'attack';
        screenShake = 7;
        sfx.play('gavel');
        courtWave(c);
    }
    if (c.knock > 0 && --c.knock === 0) judge.courtPose = 'special';
    if (c.t < COURT_D_FREEZE) return;
    // Fim do julgamento: a luta volta com o réu culpado e o confisco valendo
    judge.courtPose = null;
    judge.poseSpecial();
    if (alive(accused)) {
        accused.guiltyUntil = district.steps + COURT_GUILTY;
        accused.isParalyzed = true;
        accused.paralysisTimer = Math.max(accused.paralysisTimer || 0, accused.isDistrictBoss ? COURT_STUN / 2 : COURT_STUN);
        floatingTexts.push(new FloatingText(accused.x, accused.y - accused.height - 18, 'CULPADO!', '#ff3b3b'));
    }
    floatingTexts.push(new FloatingText(judge.x, judge.y - judge.height - 18, 'CONFISCO DE BENS!', '#ffcc4a'));
    district.verdict = { name: courtName(accused), dealt: c.dealt, until: district.steps + COURT_VERDICT_SHOW };
    courtSession = null;
};

function courtName(f) {
    return ((f.type && f.type.name) || (CHARACTERS.find(ch => ch.id === f.characterType) || { name: '?' }).name).toUpperCase();
}

// Uma martelada: onda em volta do Cangeras (a luta está congelada; o empurrão sai quando ela volta)
function courtWave(c) {
    const j = c.judge;
    c.waves.push({ x: j.x, y: j.y, t: 0 });
    for (const m of fighters) {
        if (!m.isMob || !alive(m) || m.spawnTimer > 0 || m.isPylon) continue;
        if (((m.x - j.x) / COURT_WAVE.rx) ** 2 + ((m.y - j.y) / COURT_WAVE.ry) ** 2 > 1) continue;
        m.takeDamage(COURT_WAVE.damage, {}, j);
        if (alive(m)) m.push(directionTo(j, m), COURT_WAVE.push);
    }
}

// --- Desenho ---
function drawDistrictCourt(c) {
    const d = district, fade = Math.min(1, c.t / 12);
    // No mundo: escurece o que aparece, holofotes, o alcance da onda e os anéis de cada martelada
    const s = viewScale * d.cam.z;
    ctx.save();
    ctx.setTransform(s, 0, 0, s, canvasWidth / 2 - d.cam.x * s, canvasHeight / 2 - d.cam.y * s);
    const v = districtVisible();
    ctx.fillStyle = `rgba(22, 12, 4, ${0.62 * fade})`;
    ctx.fillRect(v.left - 50, v.top - 50, v.right - v.left + 100, v.bottom - v.top + 100);
    const j = c.judge;
    ctx.strokeStyle = `rgba(255, 204, 74, ${0.45 * fade})`;
    ctx.lineWidth = 2;
    ctx.setLineDash([10, 8]);
    ctx.beginPath(); ctx.ellipse(j.x, j.y, COURT_WAVE.rx, COURT_WAVE.ry, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    for (const w of c.waves) {
        const k = w.t / COURT_WAVE.life;
        if (k >= 1) continue;
        const r = 0.25 + 0.75 * k;
        ctx.fillStyle = `rgba(255, 204, 74, ${0.18 * (1 - k)})`;
        ctx.strokeStyle = `rgba(255, 230, 140, ${1 - k})`;
        ctx.lineWidth = 6 * (1 - k) + 2;
        ctx.beginPath(); ctx.ellipse(w.x, w.y, COURT_WAVE.rx * r, COURT_WAVE.ry * r, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    for (const [f, rgb] of [[j, '255, 210, 120'], [c.accused, '255, 80, 80']]) {
        if (!alive(f)) continue;
        const light = ctx.createRadialGradient(f.x, f.y - 20, 6, f.x, f.y - 20, 90);
        light.addColorStop(0, `rgba(${rgb}, ${0.35 * fade})`);
        light.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = light;
        ctx.beginPath(); ctx.arc(f.x, f.y - 20, 90, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `rgba(${rgb}, ${0.25 * fade})`;
        ctx.beginPath(); ctx.ellipse(f.x, f.y, 38, 12, 0, 0, Math.PI * 2); ctx.fill();
    }
    for (const f of [j, c.accused]) if (alive(f)) f.draw();
    // Na tela, embaixo (em cima fica a vida dos jogadores): "TOC!", título e o martelo; o papel da sentença cobre depois
    ctx.setTransform(viewScale, 0, 0, viewScale, 0, 0);
    const cx = WORLD_W / 2, ty = WORLD_H - 92;
    ctx.globalAlpha = fade;
    ctx.textAlign = 'center';
    ctx.font = 'bold 24px Orbitron, sans-serif';
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < (c.knocks || 0); i++) ctx.fillText('TOC!', cx - 150 + i * 150, ty - 74 + (i === 1 ? -8 : 0));
    if (c.knocks >= 3) { ctx.restore(); return; } // agora quem fala é o papel da sentença
    ctx.font = 'bold 34px Orbitron, sans-serif';
    ctx.fillStyle = '#ffcc4a';
    ctx.shadowColor = '#ff9a2a';
    ctx.shadowBlur = 18;
    ctx.fillText('TRIBUNAL ABERTO', cx, ty);
    ctx.shadowBlur = 0;
    ctx.font = 'bold 15px Orbitron, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(`RÉU: ${courtName(c.accused)}`, cx, ty + 28);
    // Martelo pequeno do lado do título
    const gx = cx + 250, gy = ty - 12, angle = c.knock > 6 ? 0 : c.knock > 0 ? 0.3 : 0.6;
    ctx.fillStyle = '#4e2e14'; ctx.beginPath(); ctx.ellipse(gx - 40, gy + 14, 26, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#8a5428'; ctx.beginPath(); ctx.ellipse(gx - 40, gy + 9, 26, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.save();
    ctx.translate(gx + 30, gy - 4);
    ctx.rotate(angle);
    ctx.fillStyle = '#8a5428'; ctx.fillRect(-55, -3, 56, 6);
    ctx.fillStyle = '#6a3c1a'; ctx.fillRect(-82, -14, 30, 28);
    ctx.fillStyle = '#ffcc4a'; ctx.fillRect(-69, -14, 4, 28);
    ctx.restore();
    ctx.restore();
}

// A sentença: papel embaixo da tela, que aparece na última martelada e some depois que a luta volta
function drawCourtVerdict() {
    const d = district;
    const c = courtSession && courtSession.district && courtSession.knocks >= 3 ? courtSession : null;
    const v = c ? { name: courtName(c.accused), dealt: c.dealt, k: Math.min(1, (c.t - COURT_D_GAVELS[2]) / 10) } : d.verdict;
    if (!v) return;
    if (!c && d.steps > v.until) { d.verdict = null; return; }
    const k = c ? v.k : 1, alpha = c ? k : Math.min(1, (v.until - d.steps) / 25);
    const cx = WORLD_W / 2, py = WORLD_H - 150;
    ctx.save();
    ctx.setTransform(viewScale, 0, 0, viewScale, 0, 0);
    ctx.globalAlpha = alpha;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f1e3c0';
    ctx.fillRect(cx - 290, py, 580, 120);
    ctx.strokeStyle = '#8a5a2a';
    ctx.lineWidth = 4;
    ctx.strokeRect(cx - 290, py, 580, 120);
    ctx.fillStyle = '#2a1a0a';
    ctx.font = 'bold 22px Orbitron, sans-serif';
    ctx.fillText(`RÉU: ${v.name}`, cx, py + 34);
    ctx.font = 'bold 15px Orbitron, sans-serif';
    ctx.fillText(v.dealt > 0 ? `CRIME: AGRESSÃO (${v.dealt} de dano causado)` : 'CRIME: PERTURBAÇÃO DA ORDEM', cx, py + 64);
    ctx.fillStyle = '#8a1010';
    ctx.fillText(`PENA: +${Math.round(COURT_GUILTY_BONUS * 100)}% DE DANO POR ${COURT_GUILTY / 60} s · CRÉDITOS EM DOBRO`, cx, py + 96);
    const stamp = 1 + Math.max(0, 1 - k) * 1.5;
    ctx.translate(cx + 230, py - 4);
    ctx.rotate(-0.25);
    ctx.scale(stamp, stamp);
    ctx.strokeStyle = '#d01818';
    ctx.lineWidth = 4;
    ctx.strokeRect(-86, -21, 172, 42);
    ctx.fillStyle = '#d01818';
    ctx.font = 'bold 26px Orbitron, sans-serif';
    ctx.fillText('CULPADO', 0, 10);
    ctx.restore();
}

// Culpado: carimbo vermelho em cima da cabeça com os segundos que faltam
function drawGuiltyMarks() {
    const d = district;
    for (const f of fighters) {
        if (!f.isMob || !alive(f) || !(f.guiltyUntil > d.steps)) continue;
        const x = f.x, y = f.y - f.z - f.height - 30;
        ctx.save();
        ctx.fillStyle = 'rgba(120, 10, 10, 0.9)';
        ctx.fillRect(x - 34, y - 9, 68, 18);
        ctx.strokeStyle = '#ffcc4a';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x - 34, y - 9, 68, 18);
        ctx.font = 'bold 10px Orbitron, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#ffffff';
        ctx.fillText(`⚖ CULPADO ${Math.ceil((f.guiltyUntil - d.steps) / 60)}s`, x, y + 1);
        ctx.restore();
    }
}

const courtDrawBase = drawCourt;
drawCourt = function (c) {
    if (!c.district) return courtDrawBase(c);
    drawDistrictCourt(c);
    drawCourtVerdict();
};
