// Cybernetic Fury — configurações
// Elementos da página, estado da partida, lista de personagens, teclas e
// todos os números de balanceamento (vida, dano, custos, recargas).
// Todos os arquivos do jogo são carregados em ordem pelo index.html e compartilham estas variáveis.

// --- Configurações Iniciais ---
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const gameContainer = document.getElementById('game-container');
const hubScreen = document.getElementById('hub-screen');
const pauseScreen = document.getElementById('pause-screen');
const petScreen = document.getElementById('pet-screen');
const worldScreen = document.getElementById('world-screen'); // Distrito Zero: mapa inicial (teste dos mundos)
const selectionScreen = document.getElementById('character-selection');
const selectionTitle = document.getElementById('selection-title');
const loadingScreen = document.getElementById('loading-screen');
const gameOverScreen = document.getElementById('game-over-screen');
const winText = document.getElementById('win-text');
const matchStatsEl = document.getElementById('match-stats');
const restartButton = document.getElementById('restart-button');
const rematchButton = document.getElementById('rematch-button');
const hud = document.getElementById('hud');

// O jogo inteiro roda num "mundo" fixo de 1280x720 e é escalado para o tamanho da tela
const WORLD_W = 1280, WORLD_H = 720;
let gamePaused = false;  // menu do ESC aberto no meio da luta (pausa.js)
let shakeEnabled = true;  // opção "Tremida da tela" do menu do ESC
let canvasWidth, canvasHeight, viewScale = 1;
let gameLoopId;
let gameState = 'MENU'; // MENU, SELECT (lutadores), STAGE (arena), FIGHT, GAMEOVER

// --- Partida ---
// mode: '1v1' | '2v2' | '3v3'; humans: quantos jogadores humanos (1 a 6, até lotar os dois times; o resto é IA)
// inputs: cada humano joga no teclado ou num controle (index = qual controle o navegador detectou) e escolhe o time
// picks: lutador escolhido por cada humano, na ordem P1, P2...
const PLAYER_IDS = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'];
const MAX_KEYBOARD_PLAYERS = 2; // um de cada lado do teclado
// training: modo Treino (por dentro é um 1v1 contra um boneco parado; veja updateTraining no game.js)
const match = {
    category: 'solo', // caminho escolhido na tela inicial: 'solo', 'multi' ou 'boss'
    mode: '1v1', humans: 1, map: 'random', picks: [], training: false,
    boss: false, // modo Chefão (boss.js): por dentro usa a arena grande, todos os humanos no time ciano
    district: false, // Distrito Zero (distrito.js): salas com ondas de inimigos, todos os humanos no time ciano
    bossId: 'cerbero', // 'cerbero', 'matriarca' ou 'random'
    // Padrão: P1 e P2 no teclado, os outros no controle; times alternados (P1 ciano, P2 rosa, P3 ciano...)
    inputs: Object.fromEntries(PLAYER_IDS.map((p, i) => [p, { type: i < MAX_KEYBOARD_PLAYERS ? 'keyboard' : 'gamepad', index: null, name: '', team: i % 2 }])),
};
const teamSizeOf = mode => Number(mode[0]);
// Treino: o boneco que apanha (troca para o reserva se o jogador escolher o mesmo) e quanto tempo sem
// apanhar até a vida de todo mundo voltar e o contador de dano zerar
const TRAINING_DUMMY = 'titan', TRAINING_DUMMY_SPARE = 'aegis';
const TRAINING_RESET = 120; // 2 s
const TEAM_COLORS = ['#00ffff', '#ff4dff'];
const TEAM_NAMES = ['TIME CIANO', 'TIME ROSA'];

const CHARACTERS = [
    { id: 'titan', name: 'Titan' },
    { id: 'spark', name: 'Spark' },
    { id: 'hades', name: 'Hades' },
    { id: 'jack', name: 'Jack' },
    { id: 'kaze', name: 'Kaze' },
    { id: 'kenji', name: 'Kenji' },
    { id: 'craque', name: 'El Craque' },
    { id: 'akane', name: 'Akane' },
    { id: 'fenris', name: 'Fenris' },
    { id: 'zarek', name: 'Zarek' },
    { id: 'celestia', name: 'Celestia' },
    { id: 'flora', name: 'Flora' },
    { id: 'nyx', name: 'Nyx' },
    { id: 'mamba', name: 'Mamba' },
    { id: 'gear', name: 'Gear' },
    { id: 'roxy', name: 'Roxy' },
    { id: 'weaver', name: 'Weaver' },
    { id: 'aegis', name: 'Aegis' },
    { id: 'rhino', name: 'Rhino' },
    { id: 'anchor', name: 'Anchor' },
    { id: 'sina', name: 'Capitã Sina' },
    { id: 'coleone', name: 'Coleone' },
    { id: 'bershow', name: 'Bershow' },
    { id: 'aspas', name: 'Aspas the Darkness' },
    { id: 'cangeras', name: 'Cangeras' },
    { id: 'kairo', name: 'Kairo' },
    { id: 'vex', name: 'Vex' },
    { id: 'tessa', name: 'Tessa' },
];

// Teclas (cada ação aceita uma lista). Sozinho no teclado o jogador pode andar com WASD ou setas;
// com dois no teclado, o primeiro fica com o lado esquerdo e o segundo com o direito. Segurar o soco solta o soco forte.
const KEYMAPS = {
    solo: { up: ['w', 'arrowup'], down: ['s', 'arrowdown'], left: ['a', 'arrowleft'], right: ['d', 'arrowright'], punch: ['j'], special: ['k'], defend: ['l'] },
    left: { up: ['w'], down: ['s'], left: ['a'], right: ['d'], punch: ['f'], special: ['g'], defend: ['h'] },
    right: { up: ['arrowup'], down: ['arrowdown'], left: ['arrowleft'], right: ['arrowright'], punch: ['k'], special: ['l'], defend: ['ç', ';'] },
};

// Botões do controle (mapeamento padrão do navegador; num PS5: 0 = ✕, 1 = ◯, 2 = □, 3 = △, 4 = L1, 5 = R1)
// Na luta: □ soco, △/R1 especial, ◯/L1 defesa. Nos menus: ✕ confirma, ◯ volta.
const PAD_BUTTONS = { punch: [2], defend: [1, 4], special: [3, 5] };
const PAD_CONFIRM = 0, PAD_BACK = 1;
const PAD_DPAD = { up: 12, down: 13, left: 14, right: 15 };
const STICK_DEADZONE = 0.25;

// --- Entidades do Jogo ---
let fighters = [], aiControllers = [], particles = [], projectiles = [];
let obstacles = [], groundBalls = [];
let hazards = []; // áreas no chão que explodem depois de um aviso (Hades)
let screenShake = 0; // tremor da tela nos golpes pesados (diminui sozinho)
const DEATH_DURATION = 60; // 1 segundo caindo e sumindo
let shockwaves = []; // anéis visuais das ondas de choque do Titan
let walls = []; // Muralhas do Aegis
const TITAN_SHOCKWAVE_RADIUS = 75;
const TITAN_SHOCKWAVE_DAMAGE = 25;
let arena = { left: 0, top: 0, right: WORLD_W, bottom: WORLD_H };

const AI_DECISION_STEPS = 18;  // a IA decide a cada 18 passos (0,3 s de jogo)
const FIGHTER_RADIUS = 16;     // "pé" do lutador no chão (colisão)
const FIGHTER_HEIGHT = 64;     // altura do sprite
const MOVE_SPEED = 3.4;        // pixels por passo
const PUNCH_REACH = 46;        // alcance do soco (a partir da borda do lutador)
const BLADE_REACH = 60;        // alcance de lâminas
const STRONG_PUNCH_HOLD = 22;  // passos segurando o soco para sair o soco forte
const SPARK_CHAIN_RANGE = 340; // alcance máximo da corrente elétrica do Spark
const SPARK_CHAIN_START_DAMAGE = 6; // dano do primeiro segundo do choque (depois dobra: 6, 12, 24...)
const SPARK_CHAIN_MAX_DAMAGE = 96;   // o choque para de dobrar aqui (6, 12, 24, 48, 96, 96...)
const SPARK_CHAIN_BREAK_DAMAGE = 25; // só um golpe forte assim (ou mais) arrebenta o choque; os fracos não
const SPARK_PUNCH_DAMAGE = 18;       // soco elétrico do Spark
const KAZE_PUNCH_DAMAGE = 20;   // corte da lâmina do Kaze
const KENJI_PUNCH_DAMAGE = 14;     // soco do Kenji (o combo acelera os socos)
const KENJI_MAX_COMBO_SPEED = 7;   // o combo deixa os socos até 7x mais rápidos
const BLEED_DAMAGE = 14;         // sangramento: por segundo, por acúmulo (máximo 3 acúmulos)
const AKANE_CUTS = 7;          // cortes da Dança das Sete Lâminas
const AKANE_CUT_DAMAGE = 25;   // dano de cada corte (175 no total)
const AKANE_CUT_INTERVAL = 8;  // passos entre um corte e outro (~0,13 s)
const AKANE_INTERRUPT_DAMAGE = 100; // levando isso de dano durante a dança, ela é interrompida
const HADES_RANGE = 320;       // alcance da explosão do Hades
const HADES_RADIUS = 60;       // tamanho do círculo de fogo
const HADES_WARNING_FRAMES = 36; // 0,6 s de aviso antes de explodir
const HADES_DAMAGE = 90;
const JACK_PUMPKIN_RADIUS = 90;  // no Distrito, a abóbora do Jack explode em área: acerta e amaldiçoa todos dentro do raio (no PvP, só o alvo: 30)
const JACK_PUMPKIN_DAMAGE = 40;
const AIM_ERROR = 0.08;        // erro aleatório da mira com previsão (radianos), para não ser perfeita

// Zarek
const ZAREK_CHARGE_MAX = 200;      // barra de transformação
const ZAREK_CHARGE_ON_HIT = 4;     // ganha ao acertar
const ZAREK_CHARGE_ON_HURT = 3;    // ganha ao levar dano
const ZAREK_ULT_COST = 150;        // energia da ultimate (a barra de energia vai até aqui)
const ZAREK_ULT_COOLDOWN = 60;     // trava curta: quem manda no ritmo é a barra de energia
const ZAREK_ULT_DURATION = 90;     // 1,5 segundo dentro do oponente
const ZAREK_ULT_RANGE = 260;       // distância máxima para entrar no oponente
const ZAREK_ULT_DAMAGE = 120;      // dano base da ultimate (forma vermelha: 3x)
const ZAREK_RED_ULT_HEAL = 0.5;    // Rubra: a ultimate cura 50% do dano causado
const ZAREK_BLUE_ULT_RANGE = 400;  // Umbral: ultimate de mais longe
const ZAREK_BLUE_SPEED = 1.15;     // Umbral: 15% mais rápido
const ZAREK_BLUE_PUNCH = 13;       // Umbral: golpes mais fortes (normal: 10 / 25)
const ZAREK_BLUE_STRONG = 30;
const ZAREK_BLUE_ULT_DAMAGE = 150; // Umbral: ultimate mais forte (normal: 120)
const ZAREK_POSSESS_SLOW = 0.5;    // possuído anda na metade da velocidade (e não usa especial)

// Healers
const CELESTIA_AURA_RADIUS = 130;     // área de cura permanente ao redor dela
const CELESTIA_HEAL_ALLY = 15;        // cura por segundo em cada aliado dentro da área
const CELESTIA_HEAL_SELF = 9;         // cura por segundo nela mesma
const CELESTIA_ULT_MULTIPLIER = 3;    // ultimate: área 3x maior
const CELESTIA_ULT_DURATION = 360;    // 6 segundos
const CELESTIA_ULT_COST = 240;
const CELESTIA_ULT_COOLDOWN = 360;    // a duração da área grande (não sobrepõe)
const FLORA_FLOWER_COST = 100;        // energia por flor (~1 flor a cada 3,3 s)
const FLORA_HEAL = 90;                // cura da flor num aliado
const FLORA_SELF_HEAL = 40;           // cura da flor quando volta para ela (sem aliados)
const NYX_PUNCH_DAMAGE = 12;          // garras um pouco mais fortes que um soco comum
const NYX_PUNCH_HEAL = 15;            // cada acerto manda um orbe que cura isso no aliado mais ferido
const NYX_STRONG_HEAL = 35;           // orbe do soco forte
const NYX_LINK_COST = 180;            // Laço de Sangue
const NYX_LINK_COOLDOWN = 180;        // a duração do laço (não sobrepõe)
const NYX_LINK_DURATION = 180;        // 3 segundos
const NYX_LINK_RANGE = 300;           // alcance para prender o inimigo (arrebenta um pouco além)
const NYX_LINK_TICK = 10;             // a cada meio segundo: inimigo perde isso, aliado recupera isso (20/s)
// Atiradores: o golpe básico é um tiro
const SHOOTERS = ['mamba', 'gear', 'roxy'];
// Roxy: duas pistolas, adrenalina e Frenesi
const ROXY_SHOT_DAMAGE = 7;
const ROXY_DOUBLE_DAMAGE = 9;        // segurar o tiro: as duas pistolas juntas
const ROXY_FIRE_INTERVAL = 8;        // passos entre tiros (~0,13 s), antes da adrenalina
const ROXY_SPEED = 1.15;             // anda 15% mais rápido
const ROXY_HEIGHT = 0.85;            // é desenhada menor que os outros
const ROXY_ADRENALINE_PER_HIT = 0.1; // cada acerto; 1 = adrenalina máxima (+50% de velocidade de tiro)
const ROXY_ADRENALINE_HOLD = 60;     // 1 s sem acertar zera a adrenalina
const ROXY_FRENZY_COST = 180;
const ROXY_FRENZY_COOLDOWN = 180;    // a duração do Frenesi (não sobrepõe)
const ROXY_FRENZY_DURATION = 180;    // 3 segundos atirando sozinha, no dobro da velocidade
// Weaver: teia que deixa lento, sentido aranha e Puxão
const WEB_DAMAGE = 25;
const WEAVER_PUNCH_DAMAGE = 30;      // combo rápido de socos e chutes
const WEB_SLOW_DURATION = 120;        // 2 segundos com 50% da velocidade
const SPIDER_SENSE_CHANCE = 0.25;     // chance de desviar sozinho de um golpe ou tiro
const SPIDER_SENSE_COOLDOWN = 180;    // 3 segundos
const WEAVER_PULL_COST = 150;
const WEAVER_PULL_COOLDOWN = 60;      // trava curta
const WEAVER_PULL_RANGE = 380;
const WEAVER_PULL_SPEED = 18;         // pixels por passo enquanto o alvo é puxado
const WEAVER_PULL_DAMAGE = 35;
const WEAVER_PULL_STUN = 48;          // 0,8 s atordoado ao chegar (dá tempo de bater)
const WEAVER_KICK_DELAY = 12;         // ~0,2 s depois de puxar, chute para cima automático
const WEAVER_KICK_DAMAGE = 30;
const WEAVER_PUNCH_COOLDOWN = 16;     // combo mais rápido que o soco comum (20)
// Tanques: recebem menos dano de tudo (golpes, tiros e dano contínuo)
const TANKS = ['aegis', 'rhino', 'anchor', 'coleone'];
const TANK_ARMOR = 0.2;
// Aegis: escudo que segura tiros e Muralha de energia
const AEGIS_SPEED = 0.85;           // pesado: anda um pouco mais devagar
const AEGIS_PUNCH_DAMAGE = 28;      // pancada com o escudo (empurra)
const AEGIS_SHIELD_REACH = 38;      // defendendo, segura os tiros que passam na frente do escudo
const AEGIS_WALL_COST = 180;
const AEGIS_WALL_COOLDOWN = 240;    // a duração da Muralha (não sobrepõe)
const AEGIS_WALL_DURATION = 240;    // a parede dura 4 segundos
const AEGIS_WALL_LENGTH = 150;
const AEGIS_WALL_TICK_DAMAGE = 12;  // quem encosta na Muralha leva dano a cada 0,5 s
const AEGIS_WALL_DISTANCE = 60;     // distância da parede até o Aegis
// Rhino: embalo correndo e Estouro (disparada pela arena)
const RHINO_PUNCH_DAMAGE = 24;
const RHINO_RUN_STEPS = 60;           // 1 s correndo sem parar para pegar embalo
const RHINO_RUN_SPEED = 1.25;         // com embalo: 25% mais rápido
const RHINO_RUN_BONUS = 10;           // com embalo: o próximo golpe tira +10 e empurra forte
const RHINO_CHARGE_COST = 150;
const RHINO_CHARGE_COOLDOWN = 60;     // trava curta
const RHINO_CHARGE_DISTANCE = 520;
const RHINO_CHARGE_SPEED = 12;
const RHINO_CHARGE_DAMAGE = 90;
const RHINO_CHARGE_STUN = 40;
// Anchor: não sai do lugar com empurrões e Gancho (a corrente leva o Anchor até o inimigo)
const ANCHOR_PUNCH_DAMAGE = 28;       // golpe de âncora: lento e pesado
const ANCHOR_HOOK_COST = 120;
const ANCHOR_HOOK_COOLDOWN = 60;      // trava curta
const ANCHOR_HOOK_RANGE = 380;
const ANCHOR_HOOK_SPEED = 20;         // pixels por passo voando atrás da âncora
const ANCHOR_HOOK_DAMAGE = 60;
const ANCHOR_HOOK_STUN = 90;          // 1,5 s atordoado quando ele chega
// Coleone: pivô de basquete; agarra o inimigo, voa com ele e enterra no chão (Enterrada)
const COLEONE_PUNCH_DAMAGE = 20;      // tapa de toco
const COLEONE_STRONG_DAMAGE = 34;     // soco forte: toco que manda o inimigo para longe
const COLEONE_DUNK_COST = 180;
const COLEONE_DUNK_COOLDOWN = 60;     // trava curta
const COLEONE_DUNK_RANGE = 300;       // distância máxima para ir buscar o inimigo
const COLEONE_DUNK_RUSH = 16;         // pixels por passo correndo para agarrar
const COLEONE_DUNK_JUMP = 13;         // impulso do salto com o inimigo nas mãos (~1 s no ar)
const COLEONE_DUNK_CARRY = 140;       // quanto ele voa para a frente com o inimigo
const COLEONE_DUNK_DAMAGE = 90;       // no inimigo enterrado (não dá para bloquear)
const COLEONE_DUNK_STUN = 36;         // 0,6 s atordoado depois da enterrada
const COLEONE_SLAM_RADIUS = 100;      // onda de choque da batida no chão
const COLEONE_SLAM_DAMAGE = 60;       // em quem estiver perto da batida
const COLEONE_BALL_RANGE = 380;       // ninguém perto para agarrar: salta sozinho e enterra só a bola até aqui
const COLEONE_BALL_DAMAGE = 70;       // explosão da bola em área (dá para bloquear)
const COLEONE_BALL_FALL = 24;         // passos que a bola leva da mão dele, passando pela cesta, até o chão
let coleoneBalls = [];
// Bershow: cavaleiro negro de espadão; Fúria (bate mais forte com menos vida) e Armadura da Fúria
const BERSHOW_SWORD_DAMAGE = 22;       // espadão: acerta todos dentro do arco
const BERSHOW_STRONG_DAMAGE = 40;
const BERSHOW_SWORD_COOLDOWN = 32;     // golpe lento e pesado...
const BERSHOW_ARMOR_SWORD_COOLDOWN = 20; // ...mas com a armadura fechada ele bate bem mais rápido
const BERSHOW_RAGE_MAX = 0.5;          // Fúria: com a vida quase no fim, +50% de dano
const BERSHOW_ARMOR_COST = 270;
const BERSHOW_ARMOR_COOLDOWN = 330;    // a duração da armadura (não sobrepõe)
const BERSHOW_ARMOR_CLOSE = 30;        // 0,5 s com o visor fechando (barulho de metal) antes do corte
const BERSHOW_ARMOR_DURATION = 300;    // 5 s de armadura: sem atordoamento nem empurrão, golpes rápidos, cura batendo
const BERSHOW_ARMOR_LIFESTEAL = 0.3;   // com a armadura, cura 30% do dano dos golpes
const BERSHOW_SLASH_RANGE = 340;       // Corte Devastador: comprimento do corte
const BERSHOW_SLASH_WIDTH = 70;
const BERSHOW_SLASH_DAMAGE = 90;
// Efeito do Corte Devastador (pixelfx heavy-cleave): o arco bate no chão 20 passos depois de começar
const BERSHOW_CLEAVE_HIT = 20;
const BERSHOW_CLEAVE_PALETTE = ['#1a0408', '#3a0810', '#6e0f18', '#a8161e', '#e02a2a', '#ff6a4a', '#ffc0a0', '#ffffff']; // brasa vermelha da Fúria

// Efeito de cada golpe de quem luta corpo a corpo (pixelfx): golpe ('punch') e soco forte ('strong_punch').
// id do efeito e opções: palette (nome de uma rampa da pixelfx ou lista de cores) e as opções próprias dele.
// on: 'hit' aparece no ponto do impacto quando o golpe acerta (socos); sem ele, sai do pé de quem golpeia.
// combo: troca o efeito quando o combo chega em 'at' socos seguidos (Kenji).
// advance: segundos do começo do efeito a pular, para o corte dele bater junto com o dano (o golpe do jogo acerta
// ~0,05 s depois de começar; o soco forte ~0,08 s). forms: troca por forma (Zarek Rubra/Umbral).
// Quem não está aqui golpeia como antes.
const MELEE_FX = {
    kaze: { punch: { id: 'sword-slash', palette: 'ice' }, strong_punch: { id: 'double-slash', palette: 'ice' } },
    akane: { punch: { id: 'sword-slash', palette: 'blood' }, strong_punch: { id: 'double-slash', palette: 'blood' } },
    zarek: {
        punch: { id: 'sword-slash', palette: 'shadow' },
        strong_punch: { id: 'scythe-reap', advance: 0.06 },
        forms: {
            red: { punch: { id: 'sword-slash', palette: 'blood' }, strong_punch: { id: 'scythe-reap', advance: 0.06, palette: ['#0c0306', '#220810', '#3a0c18', '#5e1222', '#8c1a2a', '#ff5a50', '#ffc8c0', '#ffffff'] } },
            blue: { punch: { id: 'sword-slash', palette: 'ice' }, strong_punch: { id: 'scythe-reap', advance: 0.06, palette: ['#03060c', '#081428', '#0e2244', '#163466', '#244c8c', '#7fd6f0', '#d8f4ff', '#ffffff'] } },
        },
    },
    bershow: { punch: { id: 'sword-slash', palette: BERSHOW_CLEAVE_PALETTE, radius: 48 }, strong_punch: { id: 'double-slash', palette: BERSHOW_CLEAVE_PALETTE } },
    // Socos: o efeito aparece no ponto do impacto, quando acerta (on: 'hit')
    titan: { punch: { id: 'hit-spark', on: 'hit' }, strong_punch: { id: 'blunt-hit', on: 'hit' } },
    hades: { punch: { id: 'hit-spark', on: 'hit', palette: 'fire' }, strong_punch: { id: 'blunt-hit', on: 'hit', palette: 'fire', warm: '#ff8a2a' } },
    // Kenji: no combo cheio (socos mais rápidos), cada soco vira golpe crítico
    kenji: { punch: { id: 'hit-spark', on: 'hit', palette: 'gold', combo: { at: 4, id: 'crit-hit', on: 'hit', palette: 'gold' } }, strong_punch: { id: 'uppercut' } },
    cangeras: { punch: { id: 'blunt-hit', on: 'hit', palette: 'gold', warm: '#ffe066' }, strong_punch: { id: 'hammer-smash', palette: 'gold', advance: 0.07 } },
    // Kairo: a mão envolta em código vermelho dá um choque de dados no impacto
    kairo: { punch: { id: 'zap-hit', on: 'hit', palette: 'blood', scale: 1 }, strong_punch: { id: 'zap-hit', on: 'hit', palette: 'blood', scale: 1.5 } },
    // Vex: lâminas térmicas, cortes rápidos em brasa laranja
    vex: { punch: { id: 'sword-slash', palette: 'ember', scale: 1.6 }, strong_punch: { id: 'double-slash', palette: 'ember' } },
    // Tessa: a tesoura abre e fecha no sprite (tessa.js); no impacto, só o estalo do corte
    tessa: { punch: { id: 'hit-spark', on: 'hit', palette: 'cyber' }, strong_punch: { id: 'hit-spark', on: 'hit', palette: 'candy', scale: 1.6 } },
    jack: { punch: { id: 'sword-slash', palette: 'ember' }, strong_punch: { id: 'double-slash', palette: 'ember' } },
    fenris: { punch: { id: 'claw-swipe', palette: 'arcane' }, strong_punch: { id: 'claw-swipe', palette: 'shadow', scale: 2.6 } },
    weaver: { punch: { id: 'hit-spark', on: 'hit', palette: 'cyber' } },
    // Tanques: pancadas pesadas no impacto, cada um no seu elemento
    aegis: { punch: { id: 'blunt-hit', on: 'hit', palette: 'electric', warm: '#7cc8ff' }, strong_punch: { id: 'blunt-hit', on: 'hit', palette: 'electric', warm: '#7cc8ff', scale: 2.5 } },
    rhino: { punch: { id: 'blunt-hit', on: 'hit', palette: 'earth', warm: '#dcb47c' }, strong_punch: { id: 'blunt-hit', on: 'hit', palette: 'earth', warm: '#dcb47c', scale: 2.5 } },
    anchor: { punch: { id: 'blunt-hit', on: 'hit', palette: 'water', warm: '#78ccf4' }, strong_punch: { id: 'hammer-smash', palette: 'water', advance: 0.07 } },
    coleone: { punch: { id: 'hit-spark', on: 'hit', palette: 'ember' }, strong_punch: { id: 'cartoon-pow', on: 'hit', text: 'TOCO!', scale: 1 } },
    spark: { punch: { id: 'hit-spark', on: 'hit', palette: 'electric' }, strong_punch: { id: 'blunt-hit', on: 'hit', palette: 'electric', warm: '#7cc8ff' } },
    sina: { punch: { id: 'sword-slash', palette: 'metal', radius: 32 }, strong_punch: { id: 'thrust', palette: 'metal' } },
    aspas: { punch: { id: 'sword-slash', palette: 'arcane', radius: 34 }, strong_punch: { id: 'double-slash', palette: 'shadow' } },
};
// Efeito quando um tiro acerta (pixelfx), por tipo de projétil, e o clarão no cano de quem atira
const PROJECTILE_FX = {
    mamba_shot: { id: 'hit-spark', palette: 'poison' },
    nail: { id: 'hit-spark', palette: 'metal', scale: 1.5 },
    turret_shot: { id: 'hit-spark', palette: 'metal', scale: 1.2 },
    pistol_shot: { id: 'hit-spark', palette: 'neon', scale: 1.5 },
    football: { id: 'cartoon-pow', scale: 1 },
    robot_shot: { id: 'hit-spark', palette: 'blood', scale: 1.2 }, // Mini-Robô do Distrito Zero
};
const MUZZLE_FX = {
    roxy: { palette: 'neon', scale: 1.5 }, mamba: { palette: 'poison', scale: 1.5 },
    gear: { palette: 'metal', scale: 1.3 }, sina: { palette: 'gold', scale: 1.5 },
};
// O tiro em voo (pixelfx): um efeito que acompanha o projétil, girado na direção em que ele vai
const PROJECTILE_TRAIL = {
    mamba_shot: { id: 'plasma-shot', palette: 'poison', scale: 1.4 },
    pistol_shot: { id: 'laser-bolt', palette: 'neon', length: 26, scale: 1.4 },
    turret_shot: { id: 'laser-bolt', palette: 'cyber', length: 22, scale: 1.3 },
    sina_bullet: { id: 'bullet-tracer', palette: 'gold', scale: 1 },
    nail: { id: 'nail-shot', scale: 1.6 },
    robot_shot: { id: 'laser-bolt', palette: 'blood', length: 20, scale: 1.2 },
};
// Mamba: veneno com caveiras (caveiras rodando na ultimate, caveira em quem é envenenado)
const POISON_SKULL_PALETTE = ['#020a04', '#05200c', '#0a3c16', '#106624', '#1a9a34', '#3cd650', '#a4ffa8', '#e8ffe8'];
const HIT_STOP = 4; // passos em que a luta congela quando um soco forte acerta (dá peso à pancada)
let hitStop = 0;
let bershowSlashes = [];               // rastros do Corte Devastador (só visual)
// Aspas the Darkness: duas adagas, Passo Sombrio e o Exército das Sombras
const ASPAS_HEIGHT = 1.1;              // alto e magro: desenhado 10% mais alto
const ASPAS_DAGGER_DAMAGE = 14;        // combo rápido com as duas adagas
const ASPAS_DAGGER_COOLDOWN = 13;
const ASPAS_STEP_DAMAGE = 38;          // Passo Sombrio: some e reaparece atrás do inimigo cortando
const ASPAS_STEP_RANGE = 220;
const ASPAS_ARMY_COST = 220;
const ASPAS_ARMY_SIZE = 3;             // soldados de sombra por invocação...
const ASPAS_ARMY_BONUS_MAX = 3;        // ...+1 para cada inimigo que cair na partida (até +3)
const ASPAS_ARMY_DURATION = 360;       // 6 s caçando (a ultimate só volta quando eles somem)
// Cangeras: advogado do martelo de juiz. Ultimate: o Tribunal congela a luta, bate o martelo 3 vezes
// e condena por "Agressão" o inimigo que mais causou dano na partida: ele fica sem ultimate
const CANGERAS_GAVEL_DAMAGE = 20;
const CANGERAS_GAVEL_COOLDOWN = 18;
const CANGERAS_ORDER_DAMAGE = 40;       // soco forte: "ORDEM NO TRIBUNAL!", empurra para longe
const CANGERAS_ORDER_PUSH = 8;
const CANGERAS_COURT_COST = 160;
const CANGERAS_COURT_COOLDOWN = 420;
const CANGERAS_COURT_FREEZE = 180;      // 3 s com a luta congelada
const CANGERAS_COURT_GAVELS = [55, 85, 115]; // quando cada martelada bate (passos dentro do tribunal)
const CANGERAS_SENTENCE = 480;          // 8 s sem ultimate (e com a energia confiscada)
let courtSession = null;                // tribunal aberto agora (a luta fica congelada)
const SHADOW_SPEED = 3.6;
const SHADOW_DAMAGE = 12;
const SHADOW_HIT_INTERVAL = 40;        // um corte a cada 0,7 s
const SHADOW_REACH = 40;
let shadowSoldiers = [];
// Capitã Sina: faca rápida e a Roleta da Sina (pistola, tubarão ou o raro barco de água)
const SINA_KNIFE_DAMAGE = 20;
const SINA_KNIFE_COOLDOWN = 14;       // cortes mais rápidos que o soco comum (20)
const SINA_STAB_DAMAGE = 35;          // soco forte: estocada com um passo à frente
const SINA_STAB_LUNGE = 5;
const SINA_ULT_COST = 170;
const SINA_ULT_COOLDOWN = 120;        // a roleta girando e o resultado (não sobrepõe)
const SINA_SPIN_FRAMES = 60;          // a roleta gira por 1 s em cima da cabeça dela
const SINA_RESULT_FRAMES = 40;        // o resultado fica à mostra mais um pouco
const SINA_CHANCES = { pistol: 0.6, shark: 0.3, boat: 0.1 };
const SINA_PITY_AFTER = 3;            // depois de 3 giros seguidos sem barco...
const SINA_BOAT_PITY = 0.05;          // ...cada giro a mais sem barco aumenta a chance do próximo em 5%
const SINA_PISTOL_SHOTS = 4;
const SINA_PISTOL_DAMAGE = 25;
const SINA_PISTOL_INTERVAL = 8;       // passos entre os tiros
const SINA_SHARK_DAMAGE = 130;        // atravessa e empurra todos no caminho
const SINA_SHARK_SPEED = 9;
const SINA_BOAT_DAMAGE = 300;
const SINA_BOAT_RADIUS = 110;
const SINA_BOAT_STUN = 72;            // 1,2 s atordoado
const SINA_BOAT_WARNING = 48;         // 0,8 s de sombra no chão antes de cair
const SINA_BOAT_RANGE = 420;
let sinaBoats = [];
const MAMBA_SHOT_DAMAGE = 22;
const MAMBA_STRONG_DAMAGE = 45;
const MAMBA_POISON_CHANCE = 0.2;      // 20% dos tiros envenenam
// Ultimate da Mamba: nuvem tóxica que anda com ela e obriga quem está perto a se afastar
const MAMBA_CLOUD_COST = 200;
const MAMBA_CLOUD_COOLDOWN = 300;     // a duração da nuvem (não sobrepõe)
const MAMBA_CLOUD_DURATION = 300;     // 5 segundos
const MAMBA_CLOUD_RADIUS = 140;
const MAMBA_CLOUD_TICK_DAMAGE = 15;   // a cada 0,5 s (30 por segundo)
const POISON_MAX_STACKS = 3;
const POISON_DAMAGE = 6;              // por segundo, por acúmulo
const POISON_DURATION = 240;          // 4 segundos
const GEAR_NAIL_DAMAGE = 12;
const GEAR_TURRET_COST = 80;
const GEAR_TURRET_COOLDOWN = 90;      // 1,5 s entre uma torreta e outra (quem limita é a energia)
const GEAR_MAX_TURRETS = 3;           // a 4ª substitui a mais antiga
const GEAR_MAX_TURRETS_DISTRICT = 4;  // no Distrito Zero cabem 4
const gearMaxTurrets = () => (match.district ? GEAR_MAX_TURRETS_DISTRICT : GEAR_MAX_TURRETS);
const TURRET_HP = 60;                 // 4 socos (ou 2 socos fortes) para quebrar
const TURRET_RANGE = 380;
const TURRET_DAMAGE = 8;
const TURRET_FIRE_INTERVAL = 30;      // um tiro a cada 0,5 s
let turrets = [];

const MAX_HEALTH = 1000;
// Perigos dos mapas
const LAB_LASER_GAP = 120;        // brecha do laser do laboratório (dá para passar por ela)
const CHOMPER_REACH = 56;         // alcance da mordida da planta carnívora
const GARDEN_PICKUP_HEAL = 120;   // cura da flor que nasce no jardim
// Masmorra Dupla: estátuas que batem com a maça numa faixa marcada e o olhar do colosso
const STATUE_WARN = 60;           // tempo da maça erguida (com a faixa vermelha no chão) antes de bater
const STATUE_LANE_WIDTH = 74;     // largura da faixa que a maça acerta
const STATUE_LANE_LENGTH = 0.45;  // até onde a faixa vai (fração da altura da arena)
const STATUE_DAMAGE = 40;
const STATUE_PUSH = 14;
const GAZE_WARN = 90;             // olhos acendendo: dá tempo de parar
const GAZE_DURATION = 120;        // olhar aberto: quem se mexer leva o raio
const GAZE_DAMAGE = 45;
const GAZE_STUN = 45;
// Vida máxima de cada personagem (tanques aguentam mais, quem ataca de longe aguenta menos)
const HEALTH_BY_CHARACTER = {
    titan: 1200, zarek: 1200, fenris: 1150, bershow: 1150, spark: 1100,
    hades: 1000, jack: 1000, kenji: 1000, akane: 950, kaze: 950, aspas: 950, cangeras: 1050, kairo: 1000, vex: 900, tessa: 1000, craque: 950, weaver: 950, sina: 950,
    aegis: 1600, rhino: 1450, anchor: 1450, coleone: 1450,
    mamba: 900, gear: 750, roxy: 850, celestia: 950, nyx: 950, flora: 900,
};
const HEALERS = ['celestia', 'flora', 'nyx'];
let lifeOrbs = [];
// Regra do jogo: no 2v2 e no 3v3 todo time tem pelo menos uma healer (false = sorteio livre)
const FORCE_HEALER_PER_TEAM = true;
let healingFlowers = [], floatingTexts = [];
