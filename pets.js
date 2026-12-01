// Pets do Distrito Zero
// Cada jogador escolhe um pet antes de entrar (tela de pets, depois do lutador). Os desenhos (PET_ART) são gerados por
// um script de grade 24x24; a lógica fica no fim do arquivo. Carregado depois do distrito.js e do inimigos.js.

// Gerado por pet_sprites.py: grades 24x24 (2 quadros), olhando para a direita; "." é transparente
const PET_ART = {
    duck: {
        palette: {"K": "#141020", "W": "#e6ecf4", "w": "#9aa6ba", "M": "#6c7890", "O": "#ff9a2a", "o": "#c86a10", "C": "#3ff6ff", "R": "#ff3b6b", "G": "#6dff8a"},
        frames: [
            [
                '............KK..........',
                '...........KRRK.........',
                '............KMMK........',
                '.............KMKKK......',
                '.............KWWWWK.....',
                '............KWWWWWWK....',
                '...........KWWWCCCWCK...',
                '...........KWWWCCCCCKKK.',
                '...........KWWwwWWWWOOOK',
                '..........KKwwwwwwWWOOOK',
                '...K..KKKKWWwwwwwwWKooK.',
                '..KWKKWWWWWWWWwwWWK.KK..',
                '...KWWWWWWWWWWWWWK......',
                '...KWWWMMMMMMWWWWWK.....',
                '...KWWMMMMMMGMWWWWK.....',
                '...KWWMMwwwwwMwWWWK.....',
                '...KWwwMMMMMMwwwwWK.....',
                '....KwwwwwwwwwwwwK......',
                '.....KWwwwwwwwwWK.......',
                '......KKKOWWKOKK........',
                '........KOKKoooK........',
                '.......KoooKKKK.........',
                '........KKK.............',
                '........................',
            ],
            [
                '............KK..........',
                '...........KRRK.........',
                '............KMMK........',
                '.............KMKKK......',
                '.............KWWWWK.....',
                '............KWWWWWWK....',
                '...........KWWWCCCWCK...',
                '...........KWWWCCCCCKKK.',
                '...........KWWwwWWWWOOOK',
                '..........KKwwwwwwWWOOOK',
                '...K..KKKKWWwwwwwwWKooK.',
                '..KWKKWMMMMMMWwwWWK.KK..',
                '...KWWMMMMMMGMWWWK......',
                '...KWWMMwwwwwMWWWWK.....',
                '...KWWWMMMMMMWWWWWK.....',
                '...KWWWwwwwwwwwWWWK.....',
                '...KWwwwwwwwwwwwwWK.....',
                '....KwwwwwwwwwwwwK......',
                '.....KWwwwwwwwwWK.......',
                '......KKKOWWKOKK........',
                '.......KoooKKOK.........',
                '........KKKKoooK........',
                '............KKK.........',
                '........................',
            ],
        ],
    },
    sandcat: {
        palette: {"K": "#1e140c", "S": "#d8b27a", "s": "#a8824e", "L": "#f2dcb0", "D": "#5a3e22", "G": "#7dff6a", "N": "#ff8aa8", "Y": "#ffe08a"},
        frames: [
            [
                '........................',
                '..........K........K....',
                '.........KSK......KSK...',
                '..........KSK....KSSK...',
                '..........KNSKKKKSNSK...',
                '..........KSNSSSSNNSK...',
                '..........KSSSsssSNSK...',
                '.........KSSSSSSSSSSK...',
                '.........KSSSSSSSSSSK...',
                '.........KSSSGLLLGSSK...',
                '.......KKKSSSLLLLLLSK...',
                '......KSSSSSSLLNLLLK....',
                '.....KSSSSSSSSLLLLK.....',
                '.....KssSSSSLLSSKK......',
                '....KSSSSSSLLLLSSK......',
                '....KSSSSSLLLLLLSK......',
                '.KK.KSssSSLLLLLLSK......',
                'KSSKKSSSSSLLLLLLSK......',
                'KSDSKKSSSSLLLLLLK.......',
                '.KSDSSSSSSSLLLLSK.......',
                '..KSSDSSSSSSLLSLLK......',
                '...KSSSSSKSSLLKLLK......',
                '....KKKKK.KKKK.KK.......',
                '........................',
            ],
            [
                '........................',
                '..........K........K....',
                '.........KSK......KSK...',
                '..........KSK....KSSK...',
                '..........KNSKKKKSNSK...',
                '..........KSNSSSSNNSK...',
                '..........KSSSsssSNSK...',
                '.........KSSSSSSSSSSK...',
                '.........KSSSSSSSSSSK...',
                '.........KSSSGLLLGSSK...',
                '..KK...KKKSSSLLLLLLSK...',
                '.KSSK.KSSSSSSLLNLLLK.K..',
                '.KSDKKSSSSSSSSLLLLKKKYK.',
                '.KSSKKssSSSSLLSSKKLLYK..',
                '.KSSSSSSSSSLLLLSLLLLKYK.',
                '.KSSSSSSSSLLLLLLLLLK.K..',
                '.KSDSSssSSLLLLLLLLK.....',
                '.KSSSSSSSSLLLLLLSK......',
                '..KSSKSSSSLLLLLLK.......',
                '..KSSSSSSSSLLLLSK.......',
                '..KSSDSSSSSSLLSK........',
                '...KSSSSSKSSLLK.........',
                '....KKKKK.KKKK..........',
                '........................',
            ],
        ],
    },
    sharker: {
        palette: {"K": "#0a1424", "B": "#3a8ee6", "b": "#2560a8", "W": "#eaf6ff", "C": "#9fe6ff", "T": "#ffffff", "E": "#0a1424"},
        frames: [
            [
                '........................',
                '........................',
                '........................',
                '...........KK...........',
                '..........KbbK..........',
                '.K.......KbbbK..........',
                'KbK......KbbbK..........',
                '.KbK...KKbbbbbKKK.....K.',
                '.KbbKKKBBBBBBBBBBKK..KCK',
                '..KbbBBBBBBBBBBBBBBK..K.',
                '..KbBBBBBBBBBBBBBEBBK...',
                '..KBBBBBBBBBBbbbBBBBBK..',
                '..KBBBBBWWWWWWWWWWBBBK..',
                '..KbBBWWWWWWWWWWWWTTK...',
                '..KbbBWWWWWbbWWWWKKKK...',
                '.KbbKKKBWWbbbWWWWWK.....',
                '.KbK...KKKbbKKKKKK...K..',
                'KbK......KbK........KCK.',
                '.K......KbK..........K..',
                '.........K..............',
                '........................',
                '........................',
                '........................',
                '........................',
            ],
            [
                '........................',
                '........................',
                '........................',
                '...........KK...........',
                '..........KbbK..........',
                '..K......KbbbK........K.',
                '.KbK.....KbbbK.......KCK',
                '.KbbK..KKbbbbbKKK.....K.',
                '..KbKKKBBBBBBBBBBKK.....',
                '..KbbBBBBBBBBBBBBBBK....',
                '..KbBBBBBBBBBBBBBEBBK...',
                '..KBBBBBBBBBBbbbBBBBBK..',
                '..KBBBBBWWWWWWWWWWBBBK..',
                '..KbBBWWWWWWWWWWWWTTK...',
                '..KbbBWWWWWbbWWWWKKKK...',
                '..KbKKKBWWbbbWWWWWK.....',
                '.KbbK..KKKbbKKKKKK......',
                '.KbK.....KbK.........K..',
                '..K.....KbK.........KCK.',
                '.........K...........K..',
                '........................',
                '........................',
                '........................',
                '........................',
            ],
        ],
    },
    drone: {
        palette: {"K": "#0c0c18", "G": "#5a6478", "g": "#3a4152", "L": "#8a96ae", "R": "#ff3b3b", "r": "#ffb0a0", "C": "#3ff6ff", "c": "#1aa0b0", "Y": "#ffe34a"},
        frames: [
            [
                '........................',
                '........................',
                '........................',
                '........................',
                '..KKKKK...........KKKKK.',
                '.KCCCCCK.........KCCCCCK',
                '..KgcKK..KKKKKK...KgcKK.',
                '..KgggK.KGGGGGGK.KgggK..',
                '...KgggKLLLLLLGGKgggK...',
                '....KggLLLLLLLLGGggK....',
                '.....KGLLLLLRRRRGGK.....',
                '.....KGGLLLLRRrRGGK.....',
                '.....KGGGGGGRRRRGGK.....',
                '.....KGGGGGGRRRRGGK.....',
                '......KGGGGGGGGGGK......',
                '......KggYgcgYgcggK.....',
                '.......KKGGGGGGKKK......',
                '.........KKgggK.........',
                '..........KgggK.........',
                '...........KCK..........',
                '............K...........',
                '........................',
                '........................',
                '........................',
            ],
            [
                '........................',
                '........................',
                '........................',
                '........................',
                'KKKKKKKKK.......KKKKKKKK',
                'CCCCCCCCCK.....KCCCCCCCC',
                'KKKgcKKKKKKKKKK.KKKgcKKK',
                '..KgggK.KGGGGGGK.KgggK..',
                '...KgggKLLLLLLGGKgggK...',
                '....KggLLLLLLLLGGggK....',
                '.....KGLLLLLRRRRGGK.....',
                '.....KGGLLLLRRrRGGK.....',
                '.....KGGGGGGRRRRGGK.....',
                '.....KGGGGGGRRRRGGK.....',
                '......KGGGGGGGGGGK......',
                '......KggcgYgcgYggK.....',
                '.......KKGGGGGGKKK......',
                '.........KKgggK.........',
                '..........KgggK.........',
                '...........KCK..........',
                '............K...........',
                '........................',
                '........................',
                '........................',
            ],
        ],
    },
    dragon: {
        palette: {"K": "#1a0a10", "R": "#e8402a", "r": "#a8261c", "Y": "#ffd25a", "H": "#f2e6cc", "P": "#7a1830", "p": "#b02a44", "E": "#ffe34a", "F": "#ff9a2a"},
        frames: [
            [
                '.............K..KK......',
                '...K........KHKKHHK.....',
                '..KPK..K....KHHKHHK.....',
                '...KPKKpK....KHKHHK.....',
                '...KPPKKpK....KRRRRK....',
                '....KPPKppK..KRRRRRRK...',
                '....KPPPpppKKRRRRRERRKK.',
                '.....KPPPpppKRRRRRRRRRrK',
                '......KPPppppRRRRRRRRRRK',
                '......KPPpppppRRRRRRrrrK',
                '.......KRRpppRRRRKKKKKK.',
                '......KRRRRRRRRRK.......',
                'K....KRRRRRRRRRRK.......',
                'rK...KRRRRRRRRRRK.......',
                'rrK..KRRRRYYYYRRK.......',
                'rRRKKRRRRYYYYYYRK.......',
                'KRRRRRRRRYYYYYYK........',
                'KRRRRRRKRRYYYYK.........',
                '.KRRRKK.KrrKKrrK........',
                '..KKK...KrrKKrrK........',
                '........KrrKKrrK........',
                '.........KK..KK.........',
                '........................',
                '........................',
            ],
            [
                '.............K..KK......',
                '............KHKKHHK.....',
                '............KHHKHHK.....',
                '.............KHKHHK.....',
                '..............KRRRRK....',
                '.............KRRRRRRK...',
                '............KRRRRRERRKK.',
                '............KRRRRRRRRRrK',
                '............KRRRRRRRRRRF',
                '........KKKKRRRRRRRRrrrK',
                '.......KRRRRRRRRRKKKKKK.',
                '......KRRRRRRRRRK.......',
                'K....KRRRRpRRRRRK.......',
                'rK...KRRRpppppRRK.......',
                'rrK.KPRRRpppppRRK.......',
                'rRRKPPRRppppYYYRK.......',
                'KRRRRRRRppYYYYYK........',
                'KRRRRRRpRRYYYYK.........',
                '.KRRRKKKKrrKKrrK........',
                '..KKK...KrrKKrrK........',
                '........KrrKKrrK........',
                '.........KK..KK.........',
                '........................',
                '........................',
            ],
        ],
    },
};

// =====================================================================
// Os pets
// =====================================================================
// Cada jogador entra no distrito com um pet escolhido na tela de pets (depois do lutador). O pet voa (ou quica)
// do lado do dono, é pequeno, não leva dano e age sozinho nos inimigos perto. O dano dos pets cresce junto com a
// vida dos inimigos (d.scale), para continuarem úteis nos andares de cima.
const PET_IDS = ['duck', 'sandcat', 'sharker', 'drone', 'dragon', 'ball'];
const PET_INFO = {
    duck: { name: 'Mecha Duck', color: '#3ff6ff', desc: 'Hackeia as balas inimigas: elas mudam de lado e voltam nos inimigos. Sem balas no ar, trava um inimigo por um instante.' },
    sandcat: { name: 'Sand Cat', color: '#f2c27a', desc: 'Joga areia em área: os inimigos ficam cegos, andam perdidos e erram os golpes.' },
    sharker: { name: 'Sharker', color: '#3a8ee6', desc: 'Jato d\'água em área: empurra, deixa lento e Molhado. Molhado, o inimigo leva +50% de dano elétrico (Spark e Kairo).' },
    drone: { name: '1010', color: '#ff3b3b', desc: 'Drone de combate: atira laser sem parar no inimigo mais perto.' },
    dragon: { name: 'Dragão', color: '#ff7a2a', desc: 'Cospe bolas de fogo que explodem em área e deixam os inimigos queimando.' },
    ball: { name: 'Ball', color: '#ff4dff', desc: 'Quica de inimigo em inimigo sem parar: pouco dano por batida, mas nunca para.' },
};

const PET_SCALE = 2;        // pixels da tela por pixel do desenho (24x24 vira 48x48)
const PET_HOVER = 30;       // altura em que os pets voam
const PET_RANGE = 340;      // alcance a partir do pet
const PET_FOLLOW = 0.12;    // quanto o pet corre atrás do dono por passo

// Cada pet: recarga (passos) e números do golpe
const DRONE_COOLDOWN = 40, DRONE_DAMAGE = 7;
const DRAGON_COOLDOWN = 180, DRAGON_DAMAGE = 12, DRAGON_RADIUS = 60;
const SAND_COOLDOWN = 240, SAND_DAMAGE = 4, SAND_RADIUS = 75, BLIND_TIME = 180;
const WATER_COOLDOWN = 200, WATER_DAMAGE = 6, WATER_RADIUS = 75, WET_TIME = 360, WATER_SLOW = 90, WATER_PUSH = 5;
const DUCK_HACK_EVERY = 18, DUCK_HACK_RANGE = 260, DUCK_FREEZE_COOLDOWN = 300, DUCK_FREEZE_TIME = 45, DUCK_FREEZE_DAMAGE = 5;
const BALL_SPEED = 6.5, BALL_DAMAGE = 3, BALL_RADIUS = 9, BALL_HIT_GAP = 16;
// Molhado: dano elétrico a mais (quem é elétrico)
const WET_ELECTRIC = ['spark', 'kairo'];
const WET_ELECTRIC_BONUS = 1.5;

let pets = [];
let petShots = [];
let petBursts = [];

// Dano de um pet: cresce com a vida dos inimigos da sala e não passa pelo ajuste do lutador dono
// (o golpe conta como do dono, então desfaz o multiplicador dele em DISTRICT_TUNING)
function petDamage(owner, base) {
    const scale = district && district.scale ? district.scale.hp : 1;
    return base * scale / (DISTRICT_TUNING.damage[owner.characterType] || 1);
}

// Inimigos que um pet pode atingir
function petTargets() {
    return fighters.filter(f => f.isMob && alive(f) && !(f.spawnTimer > 0) && !f.isInsideOpponent);
}

function nearestMob(x, y, range, skip = null) {
    let best = null, bestD = range;
    for (const e of petTargets()) {
        if (e === skip) continue;
        const d = Math.hypot(e.x - x, e.y - y);
        if (d < bestD) { best = e; bestD = d; }
    }
    return best;
}

// Monta os pets no começo do distrito (um por jogador, com o que ele escolheu na tela de pets)
function createPets() {
    pets = [];
    petShots = [];
    petBursts = [];
    fighters.filter(f => !f.isMob).forEach((owner, i) => {
        let id = match.pets && match.pets[i];
        if (!PET_IDS.includes(id)) id = PET_IDS[Math.floor(Math.random() * PET_IDS.length)];
        pets.push({ id, owner, x: owner.x, y: owner.y, z: PET_HOVER, facing: 1, cd: 60 + i * 20, cd2: DUCK_FREEZE_COOLDOWN, act: 0, side: i % 2 ? 1 : -1, ball: null });
    });
}

function resetPets() {
    pets = [];
    petShots = [];
    petBursts = [];
}

function updatePets() {
    for (const pet of pets) {
        const owner = pet.owner;
        if (pet.act > 0) pet.act--;
        if (pet.id === 'ball') { updateBall(pet); continue; }
        // Segue o dono: um pouco atrás e do lado. Longe demais (troca de sala), aparece do lado dele.
        const tx = owner.x - owner.facing * 34 + pet.side * 6, ty = owner.y - 14 + pet.side * 10;
        if (Math.hypot(tx - pet.x, ty - pet.y) > 500) { pet.x = tx; pet.y = ty; }
        pet.x += (tx - pet.x) * PET_FOLLOW;
        pet.y += (ty - pet.y) * PET_FOLLOW;
        pet.z = PET_HOVER + Math.sin((district.steps + pet.side * 20) * 0.08) * 4;
        if (Math.abs(tx - pet.x) > 2) pet.facing = tx > pet.x ? 1 : -1;
        if (!alive(owner)) continue;
        if (pet.cd > 0) pet.cd--;
        if (pet.id === 'duck') { updateDuck(pet); continue; }
        if (pet.cd > 0) continue;
        const target = nearestMob(pet.x, pet.y, PET_RANGE);
        if (!target) continue;
        pet.facing = target.x > pet.x ? 1 : -1;
        pet.act = 14;
        if (pet.id === 'drone') {
            pet.cd = DRONE_COOLDOWN;
            firePetShot(pet, target, 'laser', 13);
            sfx.play('gear_shot');
        } else if (pet.id === 'dragon') {
            pet.cd = DRAGON_COOLDOWN;
            firePetShot(pet, target, 'fire', 6.5);
            sfx.play('swing_heavy');
        } else if (pet.id === 'sandcat') {
            pet.cd = SAND_COOLDOWN;
            firePetShot(pet, target, 'sand', 7);
            sfx.play('swing');
        } else if (pet.id === 'sharker') {
            pet.cd = WATER_COOLDOWN;
            firePetShot(pet, target, 'water', 7);
            sfx.play('web_shot');
        }
    }
    updatePetShots();
    for (const b of petBursts) b.t++;
    petBursts = petBursts.filter(b => b.t < b.life);
}

// --- Tiros dos pets: vão atrás do alvo (se ele cair, terminam onde ele estava) ---
function firePetShot(pet, target, kind, speed) {
    petShots.push({ kind, owner: pet.owner, x: pet.x + pet.facing * 14, y: pet.y, z: pet.z + 20, target, tx: target.x, ty: target.y, speed, trail: [] });
}

function updatePetShots() {
    for (const s of petShots) {
        if (alive(s.target)) { s.tx = s.target.x; s.ty = s.target.y; }
        const dx = s.tx - s.x, dy = s.ty - s.y, d = Math.hypot(dx, dy);
        s.trail.push({ x: s.x, y: s.y, z: s.z });
        if (s.trail.length > 6) s.trail.shift();
        const aimZ = alive(s.target) ? s.target.height * 0.5 : 20;
        if (d <= s.speed + 6) { petShotHit(s); s.done = true; continue; }
        s.x += dx / d * s.speed;
        s.y += dy / d * s.speed;
        s.z += (aimZ - s.z) * Math.min(1, s.speed / d);
    }
    petShots = petShots.filter(s => !s.done);
}

function petShotHit(s) {
    const owner = s.owner;
    if (s.kind === 'laser') {
        if (alive(s.target)) s.target.takeDamage(petDamage(owner, DRONE_DAMAGE), { sound: 'hit' }, owner);
        petBursts.push({ x: s.x, y: s.y, z: s.z, r: 10, color: '#ff5a5a', t: 0, life: 10 });
        return;
    }
    const area = { fire: DRAGON_RADIUS, sand: SAND_RADIUS, water: WATER_RADIUS }[s.kind];
    const color = { fire: '#ff8a2a', sand: '#e8c48a', water: '#5ab8ff' }[s.kind];
    petBursts.push({ x: s.tx, y: s.ty, z: 0, r: area, color, t: 0, life: 22, ground: true, kind: s.kind });
    for (const e of petTargets()) {
        if (Math.hypot(e.x - s.tx, e.y - s.ty) > area + e.radius) continue;
        const boss = e.isElite; // elites e chefes: efeitos pela metade
        if (s.kind === 'fire') {
            // Só quem levou a bola de fogo direto fica queimando; os de volta levam a explosão
            e.takeDamage(petDamage(owner, DRAGON_DAMAGE), e === s.target ? { type: 'burn', sound: 'hit_heavy' } : { sound: 'hit' }, owner);
        } else if (s.kind === 'sand') {
            e.takeDamage(petDamage(owner, SAND_DAMAGE), { sound: 'hit' }, owner);
            e.blindTimer = Math.max(e.blindTimer || 0, boss ? BLIND_TIME / 2 : BLIND_TIME);
        } else if (s.kind === 'water') {
            e.takeDamage(petDamage(owner, WATER_DAMAGE), { sound: 'hit' }, owner);
            e.wetTimer = Math.max(e.wetTimer || 0, WET_TIME);
            e.slowTimer = Math.max(e.slowTimer, boss ? WATER_SLOW / 2 : WATER_SLOW);
            if (!boss) e.push(normalize(e.x - s.tx, e.y - s.ty), WATER_PUSH);
        }
    }
    if (s.kind === 'fire') { screenShake = Math.max(screenShake, 3); sfx.play('hit_heavy'); }
}

// --- Mecha Duck: hackeia as balas inimigas (elas trocam de lado e vão nos inimigos) ---
function updateDuck(pet) {
    const owner = pet.owner;
    if (pet.cd2 > 0) pet.cd2--;
    if (pet.cd <= 0) {
        const shot = projectiles.find(p => !p.done && p.shooter && p.shooter.isMob && !p.hacked && Math.hypot(p.x - owner.x, p.y - owner.y) < DUCK_HACK_RANGE);
        if (shot) {
            pet.cd = DUCK_HACK_EVERY;
            pet.act = 12;
            hackBullet(pet, shot);
            return;
        }
        // Novelos do Gatuno: o hack desmancha
        const yarn = district.yarns && district.yarns.find(y => y.life > 0 && Math.hypot(y.x - owner.x, y.y - owner.y) < DUCK_HACK_RANGE);
        if (yarn) {
            pet.cd = DUCK_HACK_EVERY * 2;
            pet.act = 12;
            yarn.life = 0;
            petBeam(pet, yarn.x, yarn.y, 20);
            petBursts.push({ x: yarn.x, y: yarn.y, z: 20, r: 16, color: '#6dff8a', t: 0, life: 14 });
            sfx.play('kairo_pane');
            return;
        }
    }
    // Sem balas no ar: trava o inimigo mais perto por um instante
    if (pet.cd2 > 0) return;
    const target = nearestMob(pet.x, pet.y, DUCK_HACK_RANGE);
    if (!target) return;
    pet.cd2 = DUCK_FREEZE_COOLDOWN;
    pet.act = 14;
    pet.facing = target.x > pet.x ? 1 : -1;
    target.takeDamage(petDamage(owner, DUCK_FREEZE_DAMAGE), { sound: 'kairo_pane' }, owner);
    target.isParalyzed = true;
    target.paralysisTimer = Math.max(target.paralysisTimer || 0, target.isElite ? DUCK_FREEZE_TIME / 2 : DUCK_FREEZE_TIME);
    petBeam(pet, target.x, target.y, target.height * 0.6);
    floatingTexts.push(new FloatingText(target.x, target.y - target.height - 14, 'HACK', '#6dff8a'));
}

function hackBullet(pet, shot) {
    const owner = pet.owner;
    shot.hacked = true;
    shot.shooter = owner;           // agora é do time do jogador: acerta os inimigos
    shot.damage /= DISTRICT_TUNING.damage[owner.characterType] || 1; // o dano da bala não muda, só o lado
    shot.life = Math.max(shot.life, 60);
    const speed = Math.hypot(shot.vx, shot.vy) || 6;
    const prey = nearestMob(shot.x, shot.y, 600);
    const dir = prey ? directionTo(shot, prey) : normalize(-shot.vx, -shot.vy);
    shot.vx = dir.x * speed;
    shot.vy = dir.y * speed;
    petBeam(pet, shot.x, shot.y, 30);
    petBursts.push({ x: shot.x, y: shot.y, z: 30, r: 12, color: '#6dff8a', t: 0, life: 12 });
    sfx.play('kairo_pane');
}

function petBeam(pet, x, y, z) {
    petBursts.push({ beam: true, x1: pet.x, y1: pet.y - pet.z - 20, x2: x, y2: y - z, color: '#6dff8a', t: 0, life: 10 });
}

// --- Ball: quica de inimigo em inimigo; sem ninguém, roda em volta do dono ---
function updateBall(pet) {
    const owner = pet.owner;
    if (!pet.ball) pet.ball = { target: null, vx: 0, vy: 0, phase: 0, hitCd: 0 };
    const b = pet.ball;
    b.phase += 0.25;
    if (b.hitCd > 0) b.hitCd--;
    if (Math.hypot(owner.x - pet.x, owner.y - pet.y) > 600) { pet.x = owner.x; pet.y = owner.y; b.target = null; }
    if (!alive(b.target) || Math.hypot(b.target.x - owner.x, b.target.y - owner.y) > PET_RANGE + 120) {
        b.target = alive(owner) ? nearestMob(pet.x, pet.y, PET_RANGE) : null;
    }
    let tx, ty;
    if (b.target) { tx = b.target.x; ty = b.target.y; }
    else {
        const a = district.steps * 0.05;
        tx = owner.x + Math.cos(a) * 46; ty = owner.y + Math.sin(a) * 26;
    }
    const dx = tx - pet.x, dy = ty - pet.y, d = Math.hypot(dx, dy) || 1;
    const speed = b.target ? BALL_SPEED : Math.min(BALL_SPEED, d * 0.2);
    // Curva suave (a bola não vira na hora)
    b.vx += (dx / d * speed - b.vx) * 0.25;
    b.vy += (dy / d * speed - b.vy) * 0.25;
    pet.x += b.vx;
    pet.y += b.vy;
    pet.z = 6 + Math.abs(Math.sin(b.phase)) * 22;
    if (b.target && b.hitCd <= 0 && d < b.target.radius + BALL_RADIUS + 4) {
        b.target.takeDamage(petDamage(owner, BALL_DAMAGE), { sound: 'hit' }, owner);
        sfx.play('craque_kick');
        petBursts.push({ x: pet.x, y: pet.y, z: pet.z, r: 12, color: '#ff4dff', t: 0, life: 10 });
        b.hitCd = BALL_HIT_GAP; // sobe e volta antes da próxima batida
        // Rebate para outro inimigo perto (ou volta no mesmo, se estiver sozinho)
        const next = nearestMob(pet.x, pet.y, 260, b.target) || b.target;
        const away = normalize(pet.x - b.target.x, pet.y - b.target.y);
        b.vx = away.x * BALL_SPEED;
        b.vy = away.y * BALL_SPEED;
        b.target = next;
    }
}

// --- Efeitos dos pets nos inimigos: Cego (Sand Cat) e Molhado (Sharker) ---
const enemyPreUpdateBase = DistrictEnemy.prototype.preUpdate;
DistrictEnemy.prototype.preUpdate = function () {
    if (this.blindTimer > 0) this.blindTimer--;
    if (this.wetTimer > 0) this.wetTimer--;
    return enemyPreUpdateBase.call(this);
};

// Cego: o inimigo comum anda perdido em vez de ir atrás do jogador
const enemyThinkBase = DistrictEnemy.prototype.think;
DistrictEnemy.prototype.think = function (target, dir, d) {
    if (this.blindTimer > 0 && !this.isElite && this.mobState === 'chase') {
        if (!this.blindDir || Math.random() < 0.03) {
            const a = Math.random() * Math.PI * 2;
            this.blindDir = { x: Math.cos(a), y: Math.sin(a) };
        }
        this.walk(this.blindDir, 0.6);
        if (this.mobCooldown <= 0 && Math.random() < 0.02) this.startWindup(); // golpeia o ar de vez em quando
        return;
    }
    return enemyThinkBase.call(this, target, dir, d);
};

// Cego: o golpe sai para um lado qualquer (o tiro também)
const enemyStrikeBase = DistrictEnemy.prototype.strike;
DistrictEnemy.prototype.strike = function (target) {
    if (this.blindTimer > 0) {
        const a = Math.random() * Math.PI * 2;
        target = { x: this.x + Math.cos(a) * 5000, y: this.y + Math.sin(a) * 5000, radius: 0, isDead: false };
        if (Math.random() < 0.5) floatingTexts.push(new FloatingText(this.x, this.y - this.height - 10, 'ERROU', '#e8c48a'));
    }
    return enemyStrikeBase.call(this, target);
};

// --- Desenho ---
const petSpriteCache = {};
// Desenho do pet num canvas pequeno (guardado por pet e quadro)
function petSprite(id, frame) {
    const key = `${id}:${frame}`;
    if (petSpriteCache[key]) return petSpriteCache[key];
    const art = PET_ART[id];
    const c = document.createElement('canvas');
    c.width = c.height = 24;
    const g = c.getContext('2d');
    art.frames[frame].forEach((row, y) => {
        for (let x = 0; x < row.length; x++) {
            if (row[x] === '.') continue;
            g.fillStyle = art.palette[row[x]];
            g.fillRect(x, y, 1, 1);
        }
    });
    return (petSpriteCache[key] = c);
}

// Quadro do pet: asas e hélices batem sozinhas; o pato e o gato mudam de pose quando agem
function petFrame(pet, steps) {
    if (pet.id === 'dragon' || pet.id === 'drone') return Math.floor(steps / (pet.id === 'drone' ? 4 : 10)) % 2;
    if (pet.id === 'sharker') return Math.floor(steps / 14) % 2;
    return pet.act > 0 ? 1 : 0;
}

// Desenha um pet em (x, y) com o tamanho pedido (também usado na tela de escolha)
function drawPetArt(g, id, x, y, size, frame, flip, steps = 0) {
    if (id === 'ball') { drawBallArt(g, x, y, size / 3.2, steps); return; }
    g.save();
    g.imageSmoothingEnabled = false;
    g.translate(x, y);
    if (flip) g.scale(-1, 1);
    g.drawImage(petSprite(id, frame), -size / 2, -size / 2, size, size);
    g.restore();
}

function drawBallArt(g, x, y, r, steps) {
    g.save();
    g.shadowColor = '#ff4dff';
    g.shadowBlur = r;
    const grad = g.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.35, '#ff8aff');
    grad.addColorStop(1, '#a020c0');
    g.fillStyle = grad;
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    g.shadowBlur = 0;
    // faixa neon girando
    g.strokeStyle = '#3ff6ff';
    g.lineWidth = Math.max(1.5, r * 0.22);
    g.beginPath(); g.ellipse(x, y, r * 0.95, r * 0.35, steps * 0.12, 0, Math.PI * 2); g.stroke();
    g.restore();
}

function drawPets() {
    if (!pets.length && !petShots.length && !petBursts.length) return;
    const steps = district ? district.steps : 0;
    drawPetStatus();
    // Explosões no chão (fogo, areia, água) por baixo de tudo dos pets
    for (const b of petBursts) {
        if (!b.ground) continue;
        const k = b.t / b.life;
        ctx.save();
        ctx.globalAlpha = (1 - k) * 0.6;
        ctx.fillStyle = b.color;
        ctx.beginPath(); ctx.ellipse(b.x, b.y, b.r * (0.4 + 0.6 * k), b.r * 0.55 * (0.4 + 0.6 * k), 0, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1 - k;
        ctx.strokeStyle = b.color;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(b.x, b.y, b.r * (0.5 + 0.7 * k), b.r * 0.6 * (0.5 + 0.7 * k), 0, 0, Math.PI * 2); ctx.stroke();
        // gotas / grãos / brasas subindo
        for (let i = 0; i < 8; i++) {
            const a = i / 8 * Math.PI * 2 + b.x;
            const rr = b.r * k;
            ctx.fillStyle = b.kind === 'fire' ? (i % 2 ? '#ffe34a' : '#ff5a1a') : b.color;
            ctx.fillRect(b.x + Math.cos(a) * rr - 2, b.y + Math.sin(a) * rr * 0.55 - 30 * k * (1 - k) * 4 - 2, 4, 4);
        }
        ctx.restore();
    }
    // Sombras e pets
    for (const pet of pets) {
        ctx.save();
        ctx.globalAlpha = 0.3;
        ctx.fillStyle = '#000';
        ctx.beginPath(); ctx.ellipse(pet.x, pet.y, 12, 5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        if (pet.id === 'ball') drawBallArt(ctx, pet.x, pet.y - pet.z - BALL_RADIUS, BALL_RADIUS, steps);
        else drawPetArt(ctx, pet.id, pet.x, pet.y - pet.z - 12 * PET_SCALE, 24 * PET_SCALE, petFrame(pet, steps), pet.facing < 0);
    }
    // Tiros
    for (const s of petShots) drawPetShot(s);
    // Clarões e raios do hack
    for (const b of petBursts) {
        if (b.ground) continue;
        const k = b.t / b.life;
        ctx.save();
        ctx.globalAlpha = 1 - k;
        ctx.strokeStyle = b.color;
        ctx.shadowColor = b.color;
        ctx.shadowBlur = 8;
        if (b.beam) {
            // raio em zigue-zague do pato até o alvo
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(b.x1, b.y1);
            for (let i = 1; i < 6; i++) {
                const t = i / 6;
                ctx.lineTo(b.x1 + (b.x2 - b.x1) * t + (Math.random() - 0.5) * 8, b.y1 + (b.y2 - b.y1) * t + (Math.random() - 0.5) * 8);
            }
            ctx.lineTo(b.x2, b.y2);
            ctx.stroke();
        } else {
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(b.x, b.y - b.z, b.r * (0.4 + k), 0, Math.PI * 2); ctx.stroke();
        }
        ctx.restore();
    }
}

function drawPetShot(s) {
    ctx.save();
    const y = s.y - s.z;
    if (s.kind === 'laser') {
        const last = s.trail[0] || s;
        ctx.strokeStyle = '#ff5a5a';
        ctx.shadowColor = '#ff3b3b';
        ctx.shadowBlur = 8;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(last.x, last.y - last.z); ctx.lineTo(s.x, y); ctx.stroke();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 1;
        ctx.stroke();
    } else {
        const style = {
            fire: { r: 7, a: '#ffe34a', b: '#ff5a1a', trail: '#ff8a2a' },
            sand: { r: 6, a: '#fff0c8', b: '#c8964e', trail: '#e8c48a' },
            water: { r: 7, a: '#e0f6ff', b: '#2a8ee6', trail: '#5ab8ff' },
        }[s.kind];
        s.trail.forEach((p, i) => {
            ctx.globalAlpha = (i + 1) / s.trail.length * 0.5;
            ctx.fillStyle = style.trail;
            ctx.beginPath(); ctx.arc(p.x, p.y - p.z, style.r * (i + 1) / s.trail.length, 0, Math.PI * 2); ctx.fill();
        });
        ctx.globalAlpha = 1;
        ctx.shadowColor = style.b;
        ctx.shadowBlur = 10;
        const grad = ctx.createRadialGradient(s.x - 2, y - 2, 1, s.x, y, style.r);
        grad.addColorStop(0, style.a);
        grad.addColorStop(1, style.b);
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(s.x, y, style.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
}

// Ícones em cima dos inimigos: areia rodando (cego) e gotas caindo (molhado)
function drawPetStatus() {
    const steps = district ? district.steps : 0;
    for (const e of fighters) {
        if (!e.isMob || !alive(e)) continue;
        const top = e.y - e.z - e.height - 8;
        if (e.blindTimer > 0) {
            for (let i = 0; i < 4; i++) {
                const a = steps * 0.15 + i * Math.PI / 2;
                ctx.fillStyle = i % 2 ? '#e8c48a' : '#fff0c8';
                ctx.fillRect(e.x + Math.cos(a) * 12 - 2, top + Math.sin(a) * 4 - 2, 4, 4);
            }
        }
        if (e.wetTimer > 0) {
            for (let i = 0; i < 2; i++) {
                const k = ((steps + i * 15) % 30) / 30;
                ctx.save();
                ctx.globalAlpha = 1 - k;
                ctx.fillStyle = '#5ab8ff';
                const x = e.x + (i ? 9 : -9), y = top + 6 + k * 18 + (e.blindTimer > 0 ? 6 : 0);
                ctx.beginPath(); ctx.moveTo(x, y - 5); ctx.quadraticCurveTo(x + 4, y + 1, x, y + 2); ctx.quadraticCurveTo(x - 4, y + 1, x, y - 5); ctx.fill();
                ctx.restore();
            }
        }
    }
}

// =====================================================================
// Tela de escolha do pet (depois do lutador, só no Distrito Zero)
// =====================================================================
function openPetSelection() {
    gameState = 'PET';
    match.pets = match.pets || [];
    const step = match.pets.length + 1;
    const title = document.getElementById('pet-title');
    title.innerText = match.humans === 1 ? 'ESCOLHA SEU PET' : `ESCOLHA O PET — JOGADOR ${step}`;
    title.style.color = match.humans === 1 ? '' : TEAM_COLORS[0];
    fillPickChips(document.getElementById('pet-picks'));
    // Quem já escolheu: o pet aparece no selo do jogador
    document.querySelectorAll('#pet-picks .selection-chip').forEach((chip, i) => {
        const id = match.pets[i];
        if (id) chip.querySelector('span').innerText += ` + ${PET_INFO[id] ? PET_INFO[id].name.toUpperCase() : 'PET SORTEADO'}`;
    });
    showScreen(petScreen);
    if (typeof setPadFocus === 'function') setPadFocus(null);
}

function setupPetScreen() {
    const list = document.getElementById('pet-options');
    for (const id of [...PET_IDS, 'random']) {
        const info = id === 'random' ? { name: 'Sorteio', color: '#ffd23f', desc: 'Um pet sorteado a cada vez que você entra no distrito.' } : PET_INFO[id];
        const card = document.createElement('button');
        card.className = 'pet-card';
        card.dataset.pet = id;
        card.style.setProperty('--pet-color', info.color);
        card.innerHTML = `<canvas width="96" height="96"></canvas><span class="pet-name">${info.name}</span><span class="pet-desc">${info.desc}</span>`;
        card.addEventListener('click', () => choosePet(id));
        card.addEventListener('mouseenter', () => sfx.play('menu_move'));
        list.appendChild(card);
    }
    document.getElementById('back-to-fighters').addEventListener('click', () => menuBack());
    // Os pets se mexem nos cards enquanto a tela está aberta
    let t = 0;
    setInterval(() => {
        if (petScreen.classList.contains('hidden')) return;
        t++;
        document.querySelectorAll('#pet-options .pet-card').forEach(card => { // (os cards do mapa inicial usam o mesmo estilo)
            const g = card.querySelector('canvas').getContext('2d');
            g.clearRect(0, 0, 96, 96);
            const id = card.dataset.pet;
            const hover = card.matches(':hover') || card.classList.contains('pad-focus');
            const bob = Math.sin(t * 0.25) * (hover ? 5 : 2);
            if (id === 'random') {
                g.fillStyle = '#ffd23f';
                g.font = 'bold 56px Orbitron, sans-serif';
                g.textAlign = 'center';
                g.fillText('?', 48, 68 + bob);
                return;
            }
            const frame = id === 'drone' || id === 'dragon' || id === 'sharker' ? Math.floor(t / 2) % 2 : (hover && Math.floor(t / 4) % 2 ? 1 : 0);
            drawPetArt(g, id, 48, 50 + bob, 84, frame, false, t * 3);
        });
    }, 60);
}

function choosePet(id) {
    sfx.play('menu_confirm');
    match.pets.push(id);
    if (match.pets.length < match.humans) openPetSelection();
    else openWorldSelection(); // por enquanto: escolha do mapa inicial, para testar os mundos (mundos.js)
}

setupPetScreen();
