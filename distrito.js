// --- Distrito Zero (etapa 1: sala de teste) ---
// Modo hack and slash cooperativo (o plano completo está em distrito-zero.md). Nesta primeira etapa:
// uma sala da Neon City com ondas de Zumbis e Mini-Robôs (inimigos.js); as portas ficam trancadas até a sala
// ser limpa, e a porta de saída leva para a próxima sala, mais difícil. Defesa vira dash, e a mira automática
// dá prioridade a quem está à frente. A partida acaba quando todos os jogadores caem.

// Dash (no lugar da defesa, só neste modo)
const DASH_STEPS = 9;          // passos que o dash dura
const DASH_SPEED = 13;         // pixels por passo (~120 px no total)
const DASH_INVULN = 14;        // passos invencível
const DASH_CHARGES = 2;
const DASH_RECHARGE = 55;      // passos para recarregar uma carga
// Salas
const ROOM_INTRO = 70;         // respiro antes da primeira onda
const ROOM_SPAWN_WARN = 45;    // aviso no chão antes de cada inimigo aparecer
const ROOM_SPAWN_MIN_DIST = 230; // inimigo não nasce colado em ninguém
const ROOM_WAVE_MAX = 26;      // inimigos numa onda, no máximo
const ROOM_CLEAR_HEAL = 0.2;   // limpar a sala cura 20% da vida
const ROOM_REVIVE_HEALTH = 0.3; // quem caiu volta na sala seguinte com 30%
const ROOM_KILL_ENERGY = 10;   // energia da ultimate por inimigo derrotado
const ROOM_FADE = 24;          // passos escurecendo/clareando entre as salas
const DOOR_HALF = 46;          // meia largura da porta
const DISTRICT_MAPS = ['plaza', 'rooftop']; // Neon City

let district = null;

// --- Começo ---
// Só os humanos entram (no time 0); os inimigos chegam em ondas
function createDistrictFighters() {
    fighters = [];
    activePlayers().forEach((player, i) => {
        const char = CHARACTERS.find(c => c.id === match.picks[i]);
        const f = new Fighter(arena.left + 80, (arena.top + arena.bottom) / 2, char.name, char.id, 0, player);
        attachInput(f, player);
        f.dashCharges = DASH_CHARGES;
        f.dashRecharge = 0;
        f.dashInvuln = 0;
        f.dash = null;
        fighters.push(f);
    });
}

function startDistrict() {
    district = { room: 0, kills: 0, steps: 0, fade: 0, fadeDir: 0, bar: null, barText: '' };
    const bar = makeEl('div', 'training-bar district-bar', document.getElementById('game-container'));
    district.bar = bar;
    startDistrictRoom(1);
}

function resetDistrict() {
    district = null;
}

// Prepara a sala n: mapa, jogadores na porta de entrada, ondas e portas
function startDistrictRoom(n) {
    const d = district;
    d.room = n;
    match.map = DISTRICT_MAPS[(n - 1) % DISTRICT_MAPS.length];
    setupArena();
    mapState.banner = n === 1 ? mapState.banner : 0;
    projectiles = [];
    hazards = [];
    fighters = fighters.filter(f => !f.isMob);
    // Porta de saída num dos lados; a entrada é a do lado oposto
    const sides = ['right', 'top', 'bottom'];
    d.exit = sides[Math.floor(Math.random() * sides.length)];
    d.entry = { right: 'left', top: 'bottom', bottom: 'top' }[d.exit];
    const players = fighters.filter(f => !f.isMob);
    players.forEach((f, i) => {
        const spot = doorSpot(d.entry, 70, (i - (players.length - 1) / 2) * 44);
        f.x = spot.x; f.y = spot.y;
        f.kbx = 0; f.kby = 0;
        f.dash = null;
        if (f.isDead) {
            // Quem caiu na sala anterior volta para a próxima
            f.isDead = false;
            f.deathTimer = 0;
            f.health = Math.round(f.maxHealth * ROOM_REVIVE_HEALTH);
            floatingTexts.push(new FloatingText(f.x, f.y - f.height - 16, 'DE VOLTA!', '#6dff8a'));
        }
    });
    // Dificuldade: mais ondas, mais inimigos e inimigos mais fortes a cada sala; mais jogadores, mais inimigos
    const humans = players.length;
    d.waves = 2 + Math.min(2, Math.floor((n - 1) / 2));
    d.waveSize = Math.min(ROOM_WAVE_MAX, Math.round((4 + n * 1.5) * (1 + 0.5 * (humans - 1))));
    d.robotShare = Math.min(0.45, 0.15 + 0.05 * n);
    d.scale = { hp: 1 + 0.15 * (n - 1), damage: 1 + 0.08 * (n - 1) };
    d.wave = 0;
    d.spawns = [];
    d.phase = 'fight';
    d.delay = ROOM_INTRO;
    d.doorOpen = false;
    floorCache = null;
    announcer.call(`ROOM ${n}`, { color: '#3ff6ff', priority: 2, sub: n === 1 ? 'DISTRITO ZERO' : '' });
}

// Ponto perto de uma parede (para as portas e para quem entra): inset para dentro, offset ao longo da parede
function doorSpot(side, inset = 0, offset = 0) {
    const cx = (arena.left + arena.right) / 2, cy = (arena.top + arena.bottom) / 2;
    switch (side) {
        case 'left': return { x: arena.left + inset, y: cy + offset };
        case 'right': return { x: arena.right - inset, y: cy + offset };
        case 'top': return { x: cx + offset, y: arena.top + inset };
        default: return { x: cx + offset, y: arena.bottom - inset };
    }
}

// --- A cada passo ---
function updateDistrict() {
    const d = district;
    if (!d) return;
    d.steps++;
    updateDashes();
    // Inimigos que já terminaram de cair saem da lista
    if (d.steps % 30 === 0) fighters = fighters.filter(f => !(f.isMob && f.isDead && f.deathTimer <= 0));

    // Troca de sala: escurece, monta a próxima e clareia
    if (d.fadeDir) {
        d.fade += d.fadeDir / ROOM_FADE;
        if (d.fadeDir > 0 && d.fade >= 1) { d.fade = 1; d.fadeDir = -1; startDistrictRoom(d.room + 1); }
        else if (d.fadeDir < 0 && d.fade <= 0) { d.fade = 0; d.fadeDir = 0; }
    }

    if (d.phase === 'fight') {
        if (d.delay > 0) d.delay--;
        // Avisos no chão viram inimigos
        for (const s of d.spawns) {
            if (--s.t > 0) continue;
            fighters.push(new DistrictEnemy(s.kind, s.x, s.y, d.scale));
            for (let i = 0; i < 6; i++) particles.push(new Particle(s.x + (Math.random() - 0.5) * 24, s.y - 4, '#ff3b6b', 0, { x: (Math.random() - 0.5) * 2, y: -1 - Math.random() * 2 }));
        }
        d.spawns = d.spawns.filter(s => s.t > 0);
        const mobs = fighters.filter(f => f.isMob && alive(f)).length;
        if (!d.spawns.length && d.delay <= 0) {
            if (d.wave < d.waves && mobs <= Math.floor(d.waveSize * 0.25)) spawnWave();
            else if (d.wave >= d.waves && mobs === 0) roomCleared();
        }
    } else if (d.phase === 'cleared' && !d.fadeDir) {
        // Alguém vivo encostou na porta aberta: próxima sala
        const door = doorSpot(d.exit);
        const horizontal = d.exit === 'top' || d.exit === 'bottom';
        const through = fighters.some(f => !f.isMob && alive(f) && (horizontal
            ? Math.abs(f.x - door.x) < DOOR_HALF && Math.abs(f.y - door.y) < 14
            : Math.abs(f.y - door.y) < DOOR_HALF && Math.abs(f.x - door.x) < 14));
        if (through) { d.fadeDir = 1; d.phase = 'leaving'; sfx.play('vex_step'); }
    }
    if (d.steps % 10 === 0) updateDistrictBar();
}

function spawnWave() {
    const d = district;
    d.wave++;
    const players = fighters.filter(f => !f.isMob && alive(f));
    for (let i = 0; i < d.waveSize; i++) {
        const spot = spawnSpot(players);
        d.spawns.push({ x: spot.x, y: spot.y, kind: Math.random() < d.robotShare ? 'minirobot' : 'zombie', t: ROOM_SPAWN_WARN + i * 4 });
    }
    if (d.wave > 1) announcer.call(`WAVE ${d.wave}`, { color: '#ffb347', priority: 1 });
}

// Lugar livre (fora dos obstáculos) e longe dos jogadores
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
    d.phase = 'cleared';
    d.doorOpen = true;
    announcer.call('ROOM CLEARED!', { color: '#6dff8a', priority: 2 });
    sfx.play('heal');
    for (const f of fighters) {
        if (!f.isMob && alive(f)) f.heal(f.maxHealth * ROOM_CLEAR_HEAL, null);
    }
    const door = doorSpot(d.exit, 40);
    floatingTexts.push(new FloatingText(door.x, door.y - 30, 'PORTA ABERTA', '#3ff6ff'));
}

// Inimigo derrotado (chamado pelo knockOut): conta e carrega a ultimate de quem derrubou
function districtOnKill(mob, killer) {
    if (!district) return;
    district.kills++;
    if (killer && !killer.isMob && alive(killer)) killer.energy = Math.min(killer.maxEnergy, killer.energy + ROOM_KILL_ENERGY);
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
        if (f.dashCharges < DASH_CHARGES && ++f.dashRecharge >= DASH_RECHARGE) { f.dashCharges++; f.dashRecharge = 0; }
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
        if (e.spawnTimer > 0 || e.isInsideOpponent) continue;
        const s = score(e);
        if (s < bestScore) { best = e; bestScore = s; }
    }
    const current = f.target;
    if (best && alive(current) && current !== best && current.team !== f.team && score(current) < bestScore * 1.15) return current;
    return best;
}

// --- Fim ---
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
    winText.innerText = `DISTRITO ZERO\n${match.humans > 1 ? 'Vocês chegaram' : 'Você chegou'} à sala ${d.room} · ${d.kills} inimigos · ⏱ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    winText.style.color = '#ff3b6b';
}

// --- Desenho ---
// Barra de cima: sala, onda e inimigos restantes
function updateDistrictBar() {
    const d = district;
    if (!d || !d.bar) return;
    const mobs = fighters.filter(f => f.isMob && alive(f)).length + d.spawns.length;
    const text = d.phase === 'fight'
        ? `🏙️ DISTRITO ZERO · SALA ${d.room} · ONDA ${Math.max(1, d.wave)}/${d.waves} · ${mobs} inimigos · ${d.kills} derrotados`
        : `🏙️ DISTRITO ZERO · SALA ${d.room} LIMPA · vá até a porta aberta ▶`;
    if (text !== d.barText) { d.bar.innerText = text; d.barText = text; }
}

// No chão (antes dos lutadores): portas e avisos de onde os inimigos vão nascer
function drawDistrictGround() {
    const d = district;
    if (!d) return;
    drawDistrictDoor(d.entry, false, true);
    drawDistrictDoor(d.exit, d.doorOpen, false);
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

// Porta na parede: trancada (grade vermelha) ou aberta (passagem ciano com setas)
function drawDistrictDoor(side, open, entry) {
    const horizontal = side === 'top' || side === 'bottom';
    const c = doorSpot(side);
    const w = horizontal ? DOOR_HALF * 2 : 22, h = horizontal ? 22 : DOOR_HALF * 2;
    const x = c.x - w / 2 + (side === 'left' ? -12 : side === 'right' ? 12 : 0);
    const y = c.y - h / 2 + (side === 'top' ? -12 : side === 'bottom' ? 12 : 0);
    ctx.save();
    ctx.fillStyle = '#05030c';
    ctx.fillRect(x, y, w, h);
    if (open) {
        const pulse = 0.5 + 0.5 * Math.sin(district.steps * 0.15);
        ctx.fillStyle = `rgba(63, 246, 255, ${0.25 + 0.25 * pulse})`;
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = '#3ff6ff';
        ctx.lineWidth = 3;
        ctx.strokeRect(x, y, w, h);
        // Setas apontando para fora
        ctx.fillStyle = '#ffffff';
        ctx.globalAlpha = 0.6 + 0.4 * pulse;
        ctx.font = 'bold 16px Orbitron, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText({ right: '▶', left: '◀', top: '▲', bottom: '▼' }[side], c.x, c.y);
    } else {
        ctx.strokeStyle = entry ? '#4a4a66' : '#ff3b6b';
        ctx.lineWidth = 3;
        ctx.strokeRect(x, y, w, h);
        ctx.lineWidth = 2;
        ctx.beginPath();
        // Grade
        for (let i = 1; i < 5; i++) {
            if (horizontal) { ctx.moveTo(x + (w * i) / 5, y); ctx.lineTo(x + (w * i) / 5, y + h); }
            else { ctx.moveTo(x, y + (h * i) / 5); ctx.lineTo(x + w, y + (h * i) / 5); }
        }
        ctx.stroke();
    }
    ctx.restore();
}

// Por cima de tudo: cargas de dash embaixo de cada jogador e o escurecer entre as salas
function drawDistrictOverlay() {
    const d = district;
    if (!d) return;
    for (const f of fighters) {
        if (f.isMob || !alive(f) || f.dashCharges === undefined) continue;
        for (let i = 0; i < DASH_CHARGES; i++) {
            const full = i < f.dashCharges;
            const part = !full && i === f.dashCharges ? f.dashRecharge / DASH_RECHARGE : 0;
            ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
            ctx.fillRect(f.x - 15 + i * 16, f.y + 10, 14, 4);
            ctx.fillStyle = full ? TEAM_COLORS[f.team] : 'rgba(255, 255, 255, 0.35)';
            ctx.fillRect(f.x - 14 + i * 16, f.y + 11, 12 * (full ? 1 : part), 2);
        }
    }
    if (d.fade > 0) {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.fillStyle = `rgba(5, 3, 12, ${d.fade})`;
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);
        ctx.restore();
    }
}
