// Vendedores do Distrito Zero
// Na sala inicial de todo andar ficam três bancas: o Doc (curas), o Gatilho (armas e munição) e o Bruto (corpo:
// vida, velocidade, escudo, dash e armadura). O que eles vendem vale até o fim da run. Os desenhos (VENDOR_ART) são
// gerados por um script de grade 24x24 (busto de frente; o balcão tampa a cintura). Carregado depois do mundos.js.

// Gerado por vendor_sprites.py: grades 24x24 (2 quadros), de frente; "." é transparente
const VENDOR_ART = {
    doc: {
        palette: {"K": "#141020", "W": "#e8f0f4", "w": "#9fb0bc", "S": "#f0c8a0", "s": "#c89870", "H": "#5a3a8a", "h": "#3a2560", "G": "#6dff8a", "g": "#2a9a4a", "C": "#3ff6ff", "M": "#bfe8e0", "R": "#ff3b6b", "Y": "#d8f8ff", "m": "#7aa8a0"},
        frames: [
            [
                '.........KKKKKK.........',
                '.......KKHHhHHHKK.......',
                '......KHHhHHCHhHHK......',
                '......KHHHHYYHHHHK......',
                '......KHHHHHHHHHHK......',
                '......KHHHHHHHHHHK......',
                '......KHKKKKKKKKHK......',
                '......KHHCCCKCCCHK......',
                '......KHHSSSSSSSHK......',
                '.......KmMMMMMMMmK......',
                '....K...KMmmmmmMK.......',
                '...KwK..KMMMMMMMK.......',
                '...KwK.KKKssssKKK.K.....',
                '..KYYYKwggssssggwKWK....',
                '..KYYYWwggggggggwWWWK...',
                '..KYRYWWwggggggwWWWWK...',
                '..KYRYWWwggggggwWWWWWK..',
                '..KYRYWWWwggggwGWWWWWK..',
                '..KYRYWWWwggggGGGWWWWK..',
                '..KYYYWWWWwggwWGWWWWwK..',
                '..KwwwWWWWwWWwWWWWWWWK..',
                '..KSSSWWWWWWWWWWWWWSSK..',
                '..KSSSWWWWWWWWWWWWwSSK..',
                '...KKwWWWWWWWWWWWWwKK...',
            ],
            [
                '.........KKKKKK.........',
                '.......KKHHhHHHKK.......',
                '......KHHhHHCHhHHK......',
                '......KHHHHYYHHHHK......',
                '......KHHHHHHHHHHK......',
                '......KHHHHHHHHHHK......',
                '......KHKKKKKKKKHK......',
                '....K.KHHKKKKKKKHK......',
                '...KwKKHHSSSSSSSHK......',
                '...KwK.KmMMMMMMMmK......',
                '..KYYYK.KMmmmmmMK.......',
                '..KYYYK.KMMMMMMMK.......',
                '..KYRYKKKKssssKKK.K.....',
                '..KYRYKwggssssggwKWK....',
                '..KYRYWwggggggggwWWWK...',
                '..KYRYWWwggggggwWWWWK...',
                '..KYYYWWwggggggwWWWWWK..',
                '..KwwwWWWwggggwGWWWWWK..',
                '..KWWWWWWwggggGGGWWWWK..',
                '..KSWSWWWWwggwWGWWWWwK..',
                '..KWWWWWWWwWWwWWWWWWWK..',
                '..KWWWWWWWWWWWWWWWWSSK..',
                '...KWwWWWWWWWWWWWWwSSK..',
                '....KwWWWWWWWWWWWWwKK...',
            ],
        ],
    },
    gatilho: {
        palette: {"K": "#141020", "V": "#3a3050", "v": "#262038", "S": "#c08a60", "s": "#8a5a38", "O": "#ff9a2a", "o": "#c86a10", "M": "#9aa6ba", "m": "#5a6478", "A": "#ffd23f", "a": "#a08020", "B": "#22202e", "R": "#ff3b6b"},
        frames: [
            [
                '..KMK.....KoOK..........',
                '..KBBK....KOOK..........',
                '..KBBK...KSOoSK.........',
                '..KBBK..KSSOOSSK........',
                '..KBBK.KSSSOOSSSK.......',
                '..KBBK.KSSSSSSSSK.......',
                '..KBBK.KoOAOOOOOoK......',
                '..KBBK.KoooooooooK......',
                '.KmmmmKKSSSSSSSSK.......',
                '.KmmmOKKsssssssssK......',
                '.KmmmmKKsssKKKsssK......',
                '.KmmmmKKssssSssssK......',
                '.KmmmmK.KssssssKKKKK....',
                '..KBBSSKKssssssKKMMMK...',
                '..KBBSSaaVVvvVVVVMMMK...',
                '..KBBSSAaaVvvVVVVMMMMK..',
                '.KSSSSSVVAavvVVVVMMMRK..',
                '.KSSSSSVVVaavVVVVMmmmmK.',
                '.KSSSSSVVVVAaVVVVMMMMK..',
                '..KSSSVVVVVvaaaVVMMMMK..',
                '..KSSSVVVVVvvAaaVMmmmmK.',
                '...KKVVVVVVvvVVAaVmmmmK.',
                '....KVVVVVVvvVVVaammmmK.',
                '....KVVVVVVvvVVVVAVKKK..',
            ],
            [
                '...K......KoOK..........',
                '..KMK.....KOOK..........',
                '..KBBK...KSOoSK.........',
                '..KBBK..KSSOOSSK........',
                '..KBBK.KSSSOOSSSK.......',
                '..KBBK.KSSSSSSSSK.......',
                '..KBBK.KoOOOOOAOoK......',
                '..KBBK.KoooooooooK......',
                '..KBBK.KSSSSSSSSK.......',
                '.KmmmmKKsssssssssK......',
                '.KmmmOKKsssKKKsssK......',
                '.KmmmmKKssssSssssK......',
                '.KmmmmK.KssssssKKKKK....',
                '.KmmmmSKKssssssKKMMMK...',
                '..KBBSSaaVVvvVVVVMMMK...',
                '..KBBSSAaaVvvVVVVMMMMK..',
                '..KBBSSVVAavvVVVVMMMRK..',
                '.KSSSSSVVVaavVVVVMmmmmK.',
                '.KSSSSSVVVVAaVVVVMMMMK..',
                '.KSSSSVVVVVvaaaVVMMMMK..',
                '..KSSSVVVVVvvAaaVMmmmmK.',
                '...KKVVVVVVvvVVAaVmmmmK.',
                '....KVVVVVVvvVVVaammmmK.',
                '....KVVVVVVvvVVVVAVKKK..',
            ],
        ],
    },
    bruto: {
        palette: {"K": "#141020", "S": "#d8a070", "s": "#a06a40", "T": "#3ff6ff", "t": "#1a9aaa", "P": "#ff4dff", "p": "#a020c0", "D": "#6c7890", "d": "#3a4050", "W": "#ffffff"},
        frames: [
            [
                '........................',
                '..........KKKK..........',
                '........KKSSWSKKK.......',
                '.......KPPPPPPPPPK......',
                '......KpPPPPPPPPPK......',
                '......KpSSSSSSSSK.......',
                '.......KSssSSssSK.......',
                '.......KSSKSSKSSK.......',
                '.......KSSSSSSSSK.......',
                '........KKWWWWKK........',
                '........KSSSSSSK........',
                '......KKKssssssKKK......',
                '....KKSSSsSSSSsSSSKK....',
                '...KSSSSTsSSSSsTSSSSK...',
                '..KSSSSSTTSSSSTTSSSSSK..',
                '.KSSSSSTTTSSSSTTTSSSSSK.',
                '.KSSSSSTTTSSSSTTTSSSSSK.',
                '..KSSSSTTTTttTTTTSSSSK..',
                '..KSSSSTTTTttTTTTSSSSK..',
                '..KsSSsTTTTttTTTTsSSsK..',
                '..KsSSsttttttttttsSSsKKK',
                '..KsSSsTTTTTTTTTDDSSsKDD',
                '..KsSSsTTTTTTTTTDDddddDD',
                '..KsSSsTTTTTTTTTDDSSsKDD',
            ],
            [
                '........................',
                '..........KKKK..........',
                '........KKSSWSKKK.......',
                '.......KPPPPPPPPPK......',
                '......KpPPPPPPPPPK......',
                '......KpSSSSSSSSK.......',
                '.......KSssSSssSK.......',
                '.......KSSKSSKSSKK....KK',
                '.......KSSSSSSSSDDKKKKDD',
                '........KKKKKKKKDDddddDD',
                '........KSSSSSSKDDSSSKDD',
                '......KKKssssssKKKSSSKKK',
                '....KKSSSsSSSSsSSSSSSK..',
                '...KSSSSTsSSSSsTSSSSSK..',
                '..KSSSSSTTSSSSTTSSSSSK..',
                '.KSSSSSTTTSSSSTTTSSSSSK.',
                '.KSSSSSTTTSSSSTTTSSSSSK.',
                '..KSSSSTTTTttTTTTSSSSSK.',
                '..KSSSSTTTTttTTTTSSSSSK.',
                '..KsSSsTTTTttTTTTsKSKK..',
                '..KsSSsttttttttttsKK....',
                '..KsSSsTTTTTTTTTTsK.....',
                '..KsSSsTTTTTTTTTTsK.....',
                '..KsSSsTTTTTTTTTTsK.....',
            ],
        ],
    },
};

// =====================================================================
// Lógica dos vendedores
// =====================================================================
// Três bancas na sala inicial de todo andar (no lugar da antiga sala da loja). Cada vendedor mostra 3 itens do
// seu estoque, sorteados a cada andar. Os upgrades valem até o fim da run e se acumulam (até um máximo); cada vez
// que o grupo compra o mesmo upgrade de novo, ele fica mais caro. Kit médico e Bateria são de uso na hora (preço
// fixo). O caixa é do grupo, o upgrade é de quem comprou. Para comprar: parar na frente do item e apertar o golpe.
const VENDOR_START_CREDITS = 40;   // caixa no começo da run (o andar 1 já tem o que comprar)
const VENDOR_PRICE_GROWTH = 1.6;   // cada compra repetida do mesmo upgrade custa 60% a mais
const VENDOR_SLOTS = 3;            // itens por banca, por andar
const VENDOR_SIZE = 96;            // desenho 24x24 em 4x (bem mais alto que os itens no balcão)
const COUNTER_W = 230, COUNTER_H = 34;
const VENDOR_SLOT_GAP = 74;
// Números dos upgrades
const UP_REGEN_EVERY = 120, UP_REGEN = 0.01;     // Nanorregeneração: 1% da vida a cada 2 s (por nível)
const UP_REVIVE_HEALTH = 0.5, UP_REVIVE_INVULN = 90;
const UP_LEECH = 0.02;                           // Transfusão: 2% da vida por abate (por nível)
const UP_POWER = 0.15;                           // Overclock: +15% de dano (por nível)
const UP_CRIT_CHANCE = 0.15;                     // Mira laser: +15% de chance de crítico (por nível)
const UP_BOLT_DAMAGE = 0.35, UP_BOLT_GAP = 10, UP_BOLT_RANGE = 320, UP_BOLT_SPEED = 12;
const UP_CRYO_SLOW = 60;
const UP_SHOCK_CHANCE = 0.25, UP_SHOCK_DAMAGE = 0.5, UP_SHOCK_GAP = 20, UP_SHOCK_HOP = 170;
const UP_HP = 0.2, UP_SPEED = 0.12, UP_SHIELD = 60, UP_ARMOR = 0.1;

const VENDORS = {
    doc: { name: 'DOC', title: 'CURAS', color: '#6dff8a',
        lines: ['Fica parado, vai doer um pouquinho.', 'Sem reembolso se morrer.', 'Próximo paciente!'] },
    gatilho: { name: 'GATILHO', title: 'ARMAS', color: '#ffb347',
        lines: ['Mira no olho.', 'Essa aí faz estrago.', 'Volta viva pra comprar mais.'] },
    bruto: { name: 'BRUTO', title: 'CORPO', color: '#3ff6ff',
        lines: ['BORA, MAIS UMA!', 'Isso é proteína pura!', 'Sem dor, sem ganho!'] },
};

// max: quantas vezes cada jogador pode ter o upgrade (sem max: uso na hora)
const VENDOR_ITEMS = {
    // Doc
    kit: { vendor: 'doc', name: 'Kit médico', icon: '✚', color: '#6dff8a', price: 25, desc: 'cura 50% da vida agora' },
    regen: { vendor: 'doc', name: 'Nanorregeneração', icon: '↻', color: '#6dff8a', price: 45, max: 3, desc: 'recupera 1% da vida a cada 2 s' },
    defib: { vendor: 'doc', name: 'Desfibrilador', icon: '♡', color: '#ff6b8a', price: 60, max: 1, desc: 'ao cair, levanta na hora com 50% (uma vez)' },
    leech: { vendor: 'doc', name: 'Transfusão', icon: '◈', color: '#ff3b6b', price: 40, max: 3, desc: 'cada inimigo derrubado cura 2% da vida' },
    // Gatilho
    extra: { vendor: 'gatilho', name: 'Tiro extra', icon: '➶', color: '#ffb347', price: 55, max: 3, desc: 'cada golpe solta +1 tiro teleguiado' },
    fire: { vendor: 'gatilho', name: 'Munição incendiária', icon: '✹', color: '#ff8a2a', price: 45, max: 1, desc: 'golpes deixam os inimigos queimando' },
    cryo: { vendor: 'gatilho', name: 'Munição criogênica', icon: '❄', color: '#9adfff', price: 40, max: 1, desc: 'golpes deixam os inimigos lentos' },
    shock: { vendor: 'gatilho', name: 'Munição de choque', icon: 'ϟ', color: '#ffe34a', price: 50, max: 2, desc: '25% de chance de dar choque em 2 inimigos perto' },
    crit: { vendor: 'gatilho', name: 'Mira laser', icon: '◎', color: '#ff3b6b', price: 45, max: 3, desc: '+15% de chance de crítico (dano dobrado)' },
    power: { vendor: 'gatilho', name: 'Overclock', icon: '⚡', color: '#ffb347', price: 50, max: 3, desc: '+15% de dano' },
    battery: { vendor: 'gatilho', name: 'Bateria', icon: '▮', color: '#ffe34a', price: 35, desc: 'ultimate cheia agora' },
    // Bruto
    hp: { vendor: 'bruto', name: 'Vida extra', icon: '♥', color: '#ff4dff', price: 45, max: 3, desc: '+20% de vida máxima' },
    speed: { vendor: 'bruto', name: 'Pernas hidráulicas', icon: '»', color: '#3ff6ff', price: 40, max: 3, desc: '+12% de velocidade' },
    shield: { vendor: 'bruto', name: 'Escudo', icon: '⬡', color: '#3ff6ff', price: 50, max: 3, desc: 'começa cada sala com escudo de 60' },
    dash: { vendor: 'bruto', name: 'Dash extra', icon: '➠', color: '#ff4dff', price: 55, max: 2, desc: '+1 carga de dash' },
    armor: { vendor: 'bruto', name: 'Couraça', icon: '⛨', color: '#9aa6ba', price: 50, max: 3, desc: '-10% de dano recebido' },
};

let vendorBolts = [];   // tiros extras no ar
let vendorArcs = [];    // raios da munição de choque (só desenho)
let vendorProcOff = 0;  // > 0: dano que não dispara os efeitos (pets, tiros extras e choques)

// --- Montagem: as 3 bancas na sala inicial do andar ---
// Duas nos cantos de cima (sempre livres: as passarelas chegam no meio das paredes); a terceira no meio de cima,
// ou no meio de baixo, ou no canto de baixo, conforme as passarelas que a sala tem.
function setupVendors(room) {
    const d = district;
    d.stalls = [];
    d.bought = d.bought || {};
    const has = side => room.links.some(c => (c.horizontal ? (side === 'left' ? c.b === room : side === 'right' ? c.a === room : false)
        : (side === 'top' ? c.b === room : side === 'bottom' ? c.a === room : false)));
    const top = room.y0 + 150, bottom = room.y1 - 90;
    const spots = [{ x: room.x0 + 190, y: top }, { x: room.x1 - 190, y: top }];
    spots.push(!has('top') ? { x: room.cx, y: top } : !has('bottom') ? { x: room.cx, y: bottom } : { x: room.x0 + 190, y: bottom });
    ['doc', 'gatilho', 'bruto'].forEach((vendor, i) => {
        const spot = spots[i];
        const o = { kind: 'vendor', x: spot.x - COUNTER_W / 2, y: spot.y - COUNTER_H / 2, w: COUNTER_W, h: COUNTER_H, vendor };
        const stall = { vendor, x: spot.x, o, say: '', sayT: 0, act: 0, seed: Math.random() * 100 };
        o.stall = stall;
        obstacles.push(o);
        d.stalls.push(stall);
        const pool = Object.keys(VENDOR_ITEMS).filter(id => VENDOR_ITEMS[id].vendor === vendor).sort(() => Math.random() - 0.5).slice(0, VENDOR_SLOTS);
        pool.forEach((id, k) => d.stations.push({
            kind: 'vendor', id, stall, room, sold: false,
            x: spot.x + (k - (VENDOR_SLOTS - 1) / 2) * VENDOR_SLOT_GAP, y: o.y + o.h + 24,
        }));
    });
}

function vendorPrice(id) {
    const item = VENDOR_ITEMS[id];
    if (!item.max) return item.price;
    return Math.round(item.price * Math.pow(VENDOR_PRICE_GROWTH, (district.bought && district.bought[id]) || 0) / 5) * 5;
}

const upLevel = (f, id) => (f.vendor && f.vendor[id]) || 0;

// Compra (chamada pelo districtInteract). Devolve true: o botão foi usado
function buyFromVendor(f, st) {
    const d = district;
    const item = VENDOR_ITEMS[st.id];
    const stall = st.stall;
    if (item.max && upLevel(f, st.id) >= item.max) {
        floatingTexts.push(new FloatingText(st.x, st.y - 60, 'NO MÁXIMO', '#9a9ab8'));
        sfx.play('block');
        return true;
    }
    const price = vendorPrice(st.id);
    if (d.credits < price) {
        floatingTexts.push(new FloatingText(st.x, st.y - 60, 'SEM CRÉDITOS', '#ff3b6b'));
        vendorSay(stall, 'Volta quando tiver crédito.');
        sfx.play('block');
        return true;
    }
    d.credits -= price;
    st.sold = true;
    d.bought[st.id] = (d.bought[st.id] || 0) + 1;
    f.vendor = f.vendor || {};
    if (item.max) f.vendor[st.id] = upLevel(f, st.id) + 1;
    applyVendorItem(f, st.id);
    stall.act = 40;
    const lines = VENDORS[stall.vendor].lines;
    vendorSay(stall, lines[Math.floor(Math.random() * lines.length)]);
    sfx.play('heal');
    floatingTexts.push(new FloatingText(f.x, f.y - f.height - 18, item.max ? `${item.name.toUpperCase()} ${f.vendor[st.id]}/${item.max}` : item.name.toUpperCase(), item.color));
    for (let i = 0; i < 12; i++) particles.push(new Particle(f.x + (Math.random() - 0.5) * 30, f.chestY + (Math.random() - 0.5) * 30, item.color, 0, { x: (Math.random() - 0.5) * 2, y: -1 - Math.random() * 2 }));
    return true;
}

function vendorSay(stall, text) {
    stall.say = text;
    stall.sayT = 150;
}

// O que cada compra faz na hora (o resto age pelos ganchos abaixo, lendo o nível em f.vendor)
function applyVendorItem(f, id) {
    const n = upLevel(f, id);
    if (id === 'kit') f.heal(f.maxHealth * 0.5, null);
    else if (id === 'battery') { f.energy = f.maxEnergy; f.prevEnergy = f.maxEnergy; }
    else if (id === 'hp') {
        f.vendorBaseHp = f.vendorBaseHp || f.maxHealth;
        const before = f.maxHealth;
        f.maxHealth = Math.round(f.vendorBaseHp * (1 + UP_HP * n));
        f.heal(f.maxHealth - before, null);
    } else if (id === 'dash') { f.dashMax = DASH_CHARGES + n; f.dashCharges = f.dashMax; }
    else if (id === 'shield') f.districtShield = Math.max(f.districtShield || 0, UP_SHIELD * n);
}

// --- A cada passo (chamado pelo updateDistrict) ---
function updateVendors() {
    const d = district;
    for (const s of d.stalls || []) {
        if (s.act > 0) s.act--;
        if (s.sayT > 0) s.sayT--;
    }
    for (const f of fighters) {
        if (f.isMob || !alive(f) || !f.vendor) continue;
        if (f.vendorBoltCd > 0) f.vendorBoltCd--;
        if (f.vendorShockCd > 0) f.vendorShockCd--;
        // Nanorregeneração: sem número subindo (seria um a cada 2 s); só umas faíscas verdes
        if (f.vendor.regen && d.steps % UP_REGEN_EVERY === 0 && f.health < f.maxHealth) {
            f.health = Math.min(f.maxHealth, f.health + f.maxHealth * UP_REGEN * f.vendor.regen);
            for (let i = 0; i < 3; i++) particles.push(new Particle(f.x + (Math.random() - 0.5) * 20, f.chestY, '#6dff8a', 0, { x: 0, y: -1.2 }));
        }
    }
    updateVendorBolts();
    for (const a of vendorArcs) a.t--;
    vendorArcs = vendorArcs.filter(a => a.t > 0);
}

// Entrou numa sala de luta: o Escudo do Bruto volta cheio
function vendorsOnRoomStart() {
    for (const f of fighters) {
        if (f.isMob || !alive(f) || !upLevel(f, 'shield')) continue;
        f.districtShield = Math.max(f.districtShield || 0, UP_SHIELD * f.vendor.shield);
    }
}

// Inimigo derrubado: Transfusão cura quem derrubou
function vendorsOnKill(killer) {
    if (!killer || killer.isMob || !alive(killer) || !upLevel(killer, 'leech')) return;
    killer.health = Math.min(killer.maxHealth, killer.health + killer.maxHealth * UP_LEECH * killer.vendor.leech);
    particles.push(new Particle(killer.x, killer.chestY, '#ff3b6b', 0, { x: 0, y: -1.5 }));
}

// --- Ganchos no dano ---
// Golpe de um jogador num inimigo: Overclock e crítico mudam o dano; depois saem os efeitos da munição e os tiros
const vendorTakeDamageBase = Fighter.prototype.takeDamage;
Fighter.prototype.takeDamage = function (damage, effect = {}, attacker = null) {
    const v = attacker && attacker.vendor;
    if (!match.district || !this.isMob || !v || attacker.isMob || vendorProcOff || this.isDead) return vendorTakeDamageBase.call(this, damage, effect, attacker);
    if (v.power) damage *= 1 + UP_POWER * v.power;
    const crit = v.crit && Math.random() < UP_CRIT_CHANCE * v.crit;
    if (crit) damage *= 2;
    if (v.fire && !effect.type) effect = { ...effect, type: 'burn' };
    const blocked = vendorTakeDamageBase.call(this, damage, effect, attacker);
    if (blocked) return blocked;
    if (crit) floatingTexts.push(new FloatingText(this.x, this.y - this.height - 24, 'CRÍTICO!', '#ffd23f'));
    if (v.cryo) this.slowTimer = Math.max(this.slowTimer, this.isElite ? UP_CRYO_SLOW / 2 : UP_CRYO_SLOW);
    if (v.extra && !(attacker.vendorBoltCd > 0)) fireVendorBolts(attacker, this, damage);
    if (v.shock && !(attacker.vendorShockCd > 0) && Math.random() < UP_SHOCK_CHANCE * v.shock) vendorShock(attacker, this, damage);
    return blocked;
};

// Jogador levando dano: Couraça reduz; Desfibrilador segura a queda uma vez
const vendorLoseHealthBase = Fighter.prototype.loseHealth;
Fighter.prototype.loseHealth = function (amount, attacker) {
    if (match.district && !this.isMob && this.vendor && amount > 0) {
        if (this.vendor.armor) amount *= 1 - UP_ARMOR * this.vendor.armor;
        if (this.vendor.defib && amount - (this.districtShield || 0) >= this.health) {
            this.vendor.defib = 0; // gasto: dá para comprar outro
            this.districtShield = 0;
            this.health = Math.round(this.maxHealth * UP_REVIVE_HEALTH);
            this.dashInvuln = UP_REVIVE_INVULN;
            floatingTexts.push(new FloatingText(this.x, this.y - this.height - 20, 'DESFIBRILADOR!', '#ff6b8a'));
            for (let i = 0; i < 16; i++) particles.push(new Particle(this.x + (Math.random() - 0.5) * 30, this.chestY + (Math.random() - 0.5) * 30, '#6dff8a', 0, { x: (Math.random() - 0.5) * 3, y: -1 - Math.random() * 2 }));
            screenShake = Math.max(screenShake, 5);
            sfx.play('heal');
            return;
        }
    }
    return vendorLoseHealthBase.call(this, amount, attacker);
};

// Velocidade: o que o lutador andou neste passo, um pouco a mais (dash, empurrão e pulo não mudam)
const vendorUpdateBase = Fighter.prototype.update;
Fighter.prototype.update = function (...args) {
    const n = match.district && !this.isMob && upLevel(this, 'speed');
    if (!n) return vendorUpdateBase.apply(this, args);
    this.moveX = 0;
    this.moveY = 0;
    const out = vendorUpdateBase.apply(this, args);
    this.x += this.moveX * UP_SPEED * n;
    this.y += this.moveY * UP_SPEED * n;
    return out;
};

// O dano dos pets não dispara os efeitos da munição (seria um golpe "de graça" a cada tiro deles)
const vendorUpdatePetsBase = updatePets;
updatePets = function () {
    vendorProcOff++;
    try { vendorUpdatePetsBase(); } finally { vendorProcOff--; }
};

// --- Tiro extra: projéteis teleguiados em outros inimigos perto do que levou o golpe ---
function fireVendorBolts(owner, hit, damage) {
    owner.vendorBoltCd = UP_BOLT_GAP;
    const near = fighters.filter(e => e.isMob && alive(e) && e !== hit && !e.shielded && !(e.spawnTimer > 0) && Math.hypot(e.x - hit.x, e.y - hit.y) < UP_BOLT_RANGE)
        .sort((a, b) => Math.hypot(a.x - hit.x, a.y - hit.y) - Math.hypot(b.x - hit.x, b.y - hit.y));
    for (let i = 0; i < owner.vendor.extra; i++) {
        const target = near[i] || near[0] || hit;
        const a = Math.random() * Math.PI * 2;
        vendorBolts.push({ owner, target, x: owner.x, y: owner.y, z: owner.height * 0.6, vx: Math.cos(a) * 5, vy: Math.sin(a) * 3, damage: damage * UP_BOLT_DAMAGE, life: 90, trail: [] });
    }
    sfx.play('gear_shot');
}

function updateVendorBolts() {
    for (const b of vendorBolts) {
        b.life--;
        b.trail.push({ x: b.x, y: b.y - b.z });
        if (b.trail.length > 5) b.trail.shift();
        if (!alive(b.target)) { b.life = Math.min(b.life, 8); b.x += b.vx; b.y += b.vy; continue; }
        const dx = b.target.x - b.x, dy = b.target.y - b.y, d = Math.hypot(dx, dy) || 1;
        // Curva até o alvo (sai de lado e vira)
        b.vx += (dx / d * UP_BOLT_SPEED - b.vx) * 0.25;
        b.vy += (dy / d * UP_BOLT_SPEED - b.vy) * 0.25;
        b.x += b.vx;
        b.y += b.vy;
        b.z += (b.target.height * 0.5 - b.z) * 0.2;
        if (d < UP_BOLT_SPEED + b.target.radius * 0.5) {
            vendorProcOff++;
            try { b.target.takeDamage(b.damage, { sound: 'hit' }, b.owner); } finally { vendorProcOff--; }
            for (let i = 0; i < 4; i++) particles.push(new Particle(b.x, b.y - b.z, '#ffb347', 0, { x: (Math.random() - 0.5) * 3, y: (Math.random() - 0.5) * 3 }));
            b.life = 0;
        }
    }
    vendorBolts = vendorBolts.filter(b => b.life > 0);
}

// --- Munição de choque: o raio pula do alvo para até 2 inimigos perto ---
function vendorShock(owner, hit, damage) {
    owner.vendorShockCd = UP_SHOCK_GAP;
    let from = hit;
    const used = [hit];
    for (let k = 0; k < 2; k++) {
        const next = fighters.filter(e => e.isMob && alive(e) && !used.includes(e) && !e.shielded && Math.hypot(e.x - from.x, e.y - from.y) < UP_SHOCK_HOP)
            .sort((a, b) => Math.hypot(a.x - from.x, a.y - from.y) - Math.hypot(b.x - from.x, b.y - from.y))[0];
        if (!next) break;
        vendorProcOff++;
        try { next.takeDamage(damage * UP_SHOCK_DAMAGE, { sound: 'hit' }, owner); } finally { vendorProcOff--; }
        next.slowTimer = Math.max(next.slowTimer, 20);
        vendorArcs.push({ a: { x: from.x, chestY: from.chestY }, b: { x: next.x, chestY: next.chestY }, t: 14 });
        used.push(next);
        from = next;
    }
    if (used.length > 1) sfx.play('kairo_pane');
}

function resetVendors() {
    vendorBolts = [];
    vendorArcs = [];
}

// --- Desenho ---
const vendorSpriteCache = {};
function vendorSprite(id, frame) {
    const key = `${id}:${frame}`;
    if (vendorSpriteCache[key]) return vendorSpriteCache[key];
    const art = VENDOR_ART[id];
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
    return (vendorSpriteCache[key] = c);
}

// Banca: o vendedor atrás do balcão, os itens em cima e o letreiro (desenhada na ordem dos obstáculos)
function drawVendorStall(o) {
    const d = district;
    const s = o.stall;
    if (!d || !s) return;
    const info = VENDORS[s.vendor];
    const t = d.steps;
    const cx = o.x + o.w / 2;
    ctx.save();
    // sombra no chão
    ctx.fillStyle = 'rgba(5, 0, 15, 0.45)';
    ctx.beginPath(); ctx.ellipse(cx, o.y + o.h, o.w * 0.55, 12, 0, 0, Math.PI * 2); ctx.fill();
    // vendedor (pisca/mexe de vez em quando; anima mais depois de vender)
    const idle = Math.floor((t + s.seed * 7) / 20) % 9 === 0;
    const frame = (s.act > 0 ? Math.floor(s.act / 10) % 2 === 0 : idle) ? 1 : 0;
    const breathe = Math.sin(t * 0.05 + s.seed) > 0.6 ? 1 : 0;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(vendorSprite(s.vendor, frame), cx - VENDOR_SIZE / 2, o.y + 20 - VENDOR_SIZE - breathe, VENDOR_SIZE, VENDOR_SIZE);
    // balcão: tampo na cor do vendedor e frente escura com faixa neon
    ctx.fillStyle = '#1a1430';
    ctx.fillRect(o.x, o.y + 10, o.w, o.h - 10);
    ctx.fillStyle = hexAlpha(info.color, 0.85);
    ctx.fillRect(o.x - 4, o.y, o.w + 8, 10);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.fillRect(o.x - 4, o.y, o.w + 8, 2);
    ctx.fillStyle = hexAlpha(info.color, 0.35 + 0.2 * Math.sin(t * 0.08 + s.seed));
    ctx.fillRect(o.x, o.y + o.h - 6, o.w, 2);
    // letreiro em cima do vendedor
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const sy = o.y - VENDOR_SIZE - 6;
    ctx.font = 'bold 15px Orbitron, sans-serif';
    ctx.shadowColor = info.color;
    ctx.shadowBlur = 10;
    ctx.fillStyle = info.color;
    ctx.fillText(info.name, cx, sy);
    ctx.shadowBlur = 0;
    ctx.font = 'bold 10px Orbitron, sans-serif';
    ctx.fillStyle = '#c8c8d8';
    ctx.fillText(info.title, cx, sy + 14);
    // itens em cima do balcão, com o preço na frente
    for (const st of d.stations) {
        if (st.stall !== s) continue;
        const item = VENDOR_ITEMS[st.id];
        if (!st.sold) {
            const bob = Math.sin(t * 0.08 + st.x) * 2;
            const iy = o.y - 8 + bob;
            const glow = ctx.createRadialGradient(st.x, iy, 2, st.x, iy, 22);
            glow.addColorStop(0, hexAlpha(item.color, 0.55));
            glow.addColorStop(1, hexAlpha(item.color, 0));
            ctx.fillStyle = glow;
            ctx.fillRect(st.x - 22, iy - 22, 44, 44);
            ctx.font = 'bold 20px sans-serif';
            ctx.fillStyle = item.color;
            ctx.fillText(item.icon, st.x, iy);
            const price = vendorPrice(st.id);
            ctx.font = 'bold 12px Orbitron, sans-serif';
            ctx.fillStyle = d.credits >= price ? '#ffd23f' : '#ff6b8a';
            ctx.fillText(`${price}¢`, st.x, o.y + 22);
        } else {
            ctx.font = 'bold 9px Orbitron, sans-serif';
            ctx.fillStyle = '#6a6a8a';
            ctx.fillText('VENDIDO', st.x, o.y + 22);
        }
    }
    ctx.restore();
}

// No chão, na frente de cada item: o lugar de parar para comprar (e o aviso logo abaixo, para quem está perto)
function drawVendorSpot(st, near) {
    const d = district;
    const item = VENDOR_ITEMS[st.id];
    if (!st.sold) {
        ctx.save();
        ctx.globalAlpha = near ? 0.9 : 0.35;
        ctx.strokeStyle = item.color;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(st.x, st.y, 22, 8, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
    }
    if (!near || st.sold) return;
    // Entre dois itens vizinhos, o aviso é só do mais perto
    const closest = d.stations.filter(s => s.kind === 'vendor' && !s.sold)
        .sort((a, b) => Math.hypot(a.x - near.x, a.y - near.y) - Math.hypot(b.x - near.x, b.y - near.y))[0];
    if (closest !== st) return;
    const price = vendorPrice(st.id);
    const lvl = item.max ? ` (${upLevel(near, st.id)}/${item.max})` : '';
    const maxed = item.max && upLevel(near, st.id) >= item.max;
    d.prompts.push([st.x, st.y + 48, maxed ? `${item.name} · NO MÁXIMO` : `${interactKey(near)} ▸ ${item.name}${lvl} · ${price}¢`, item.desc]);
}

// Por cima: tiros extras, raios de choque e o balão de fala dos vendedores
function drawVendorsOverlay() {
    const d = district;
    for (const b of vendorBolts) {
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 179, 71, 0.6)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        b.trail.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
        ctx.lineTo(b.x, b.y - b.z);
        ctx.stroke();
        ctx.fillStyle = '#fff1c8';
        ctx.beginPath(); ctx.arc(b.x, b.y - b.z, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    }
    for (const a of vendorArcs) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, a.t / 8);
        drawLightningChain(a.a, a.b);
        ctx.restore();
    }
    for (const s of d.stalls || []) {
        if (s.sayT <= 0) continue;
        ctx.save();
        ctx.globalAlpha = Math.min(1, s.sayT / 20);
        ctx.font = 'bold 12px sans-serif';
        const w = ctx.measureText(s.say).width + 18;
        const x = s.x + 30, y = s.o.y - VENDOR_SIZE + 4;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.fillRect(x, y - 14, w, 24);
        ctx.beginPath(); ctx.moveTo(x + 6, y + 10); ctx.lineTo(x - 2, y + 18); ctx.lineTo(x + 16, y + 10); ctx.fill();
        ctx.fillStyle = '#141020';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(s.say, x + 9, y - 2);
        ctx.restore();
    }
}

// O balcão entra na lista de obstáculos (é sólido e fica na ordem certa com os lutadores)
const vendorDrawObstacleBase = drawObstacle;
drawObstacle = function (o) {
    if (o.kind === 'vendor') return drawVendorStall(o);
    return vendorDrawObstacleBase(o);
};
