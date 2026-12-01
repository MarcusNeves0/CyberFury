// --- Distrito Zero: inimigos de tema de cada mundo ---
// Cada mundo só tem inimigos do próprio tema. Neon City: Mini-Robô (já existia), Androide de segurança (soco) e
// Drone de ataque (rodeia e dá rasante). Mundo das Teias: Filhote de aranha (já existia), Aranha tecelã (atira
// teia) e Mosca (zigue-zague e bote). Casa do Gato: Gato capanga (já existia) e Velha dos gatos (arremessa dois
// gatos e depois corre atrás). A Montanha tem os de pedra (montanha.js). Carregado depois do chefes-distrito.js e
// antes do pets.js (o Cego dos pets vale também para estes).

// Gerado por theme_sprites.py (64x64, olhando para a direita)
// --- Androide de segurança (Neon City) ---
// Robô humanoide cromado com faixa neon e viseira vermelha; vem para cima e dá socos com o punhão.
pixelCharacters.robothug = {
    size: 64,
    legStart: 46,
    palette: {
        K: OUTLINE, M: '#a8b0c4', m: '#626a7c', D: '#2a2f3a', P: '#ff4dff', p: '#a020c0', R: '#ff3b3b', r: '#ffb0a0', W: '#ffffff',
    },
    idle: [
        '',
        '',
        '',
        '',
        '..................................K',
        '.................................KPK',
        '.................................KmmK',
        '.................................KmmK',
        '.............................KKKKKmmKKKKKKK',
        '............................KmmmMMMMMMMMMMMK',
        '............................KmmmMMMMMMMMMMMK',
        '............................KmmmMMMMMMMMMMMK',
        '............................KmmmMMMMMMMMMMMK',
        '............................KmmmMDDDDDDDDDDDK',
        '............................KmmmMDDRRRRRrRRRK',
        '............................KmmmMDDRRRRRRRRRK',
        '............................KmmmMDDDDDDDDDDDK',
        '............................KmmmMMMMMMMMMMMK',
        '............................KmmmMMMMMMMMMMMK',
        '............................KmmmMDDDDDDDDMMK',
        '............................KmmmMMMMMMMMMMMK',
        '............................KmmmMMMMMMMMMMMK',
        '..........................KKKKKKKKKKKMMMMMK',
        '.....................KKKKKMMMKKKKMMMMMMMMMK',
        '....................KmmmMMMMKMMMMKMMMMMMMMK',
        '....................KmmmMMMKMMMMMMKMMMMMMMMK',
        '....................KmmmMMMKMMMMMMKMMMMMMMMK',
        '....................KmmmMMDKMMMMMMKMMMMMMMMK',
        '....................KmmmMMDKMMMMMMMKMMMMMMMK',
        '...................KMmmmMMDDKMMMMMMKMMMMMMMK',
        '...................KMmmmMMDDKMMMMMMMKMMMMMMK',
        '...................KMmmmMMMMKKMMMMMMKMMMMMMMK',
        '...................KMmmmMMMMMKMMMMMMKMMMMMMMK',
        '...................KMmmmPPPPPKMMMMMMMKPPPPMMK',
        '...................KMmmmPPPPPPKMMMMMMKPPPPMMK',
        '...................KMmmmMMMMMMKMMMMMMKKMMMMK',
        '....................KmmmMMMMMMKMMMMMMMKMMMMK',
        '....................KmmmMMMMMMMKMMMMMMKMMMMK',
        '....................KmmmMMMMMMMKMMMMMMMKMMmK',
        '....................KmmmMMMMMMMKKKKKKKKKKKmK',
        '....................KmmmMMMMMMMKmmMMMMMMMKK',
        '....................KmmmMMMMMMMKmmMMMMMMMK',
        '....................KmmmMMMMMMMKmmMMMMPPPK',
        '....................KmmmMMMMMMMKmmMMMMPPPK',
        '....................KmDDDDDDDDDKmmMMMMPPPKK',
        '....................KmDDDDDDDDDKmmMMMMPPPKK',
        '.....................KDDDDDDDDDKmmMMMMMMMKK',
        '......................KKmMMMMmKKmmMMMMMMMK',
        '.......................KmMMMMmKKKKKKKKKKKK',
        '.......................KmMMMMmK..KmMMMMmK',
        '.......................KmMMMMmK..KmMMMMmK',
        '.......................KDDDDDDK..KDDDDDDK',
        '.......................KDDDDDDK..KDDDDDDK',
        '.......................KmMMMMmK..KmMMMMmK',
        '.......................KmMMMMmK..KmMMMMmK',
        '.......................KmMMMMmK..KmMMMMmK',
        '.......................KmMMMMmK..KmMMMMmK',
        '......................KKmMMMMmK..KmMMMMmKKK',
        '.....................KDDDDDDDDDKKDDDDDDDDDDK',
        '.....................KDDDDDDDDDKKDDDDDDDDDDK',
        '.....................KDDDDDDDDDKKDDDDDDDDDDK',
        '.....................KDDDDDDDDDKKDDDDDDDDDDK',
        '......................KKKKKKKKK..KKKKKKKKKK',
    ],
    attack: {
        23: '.....................KKKKKMMMMKKKKKKKKKKKKK.......KKKKKKKKKKK',
        24: '....................KmmmMMMMMKMMMMMMMMMMMMKKKKKKKKKmmMMMMMMMK',
        25: '....................KmmmMMMMKMMMMMMMMMMMMMMMMMMMMMKmmMMMMMMMK',
        26: '....................KmmmMMMMKMMMMMMMMMMMMMMMMMMMMMKmmMMMMPPPK',
        27: '....................KmmmMMDDKMMMMMMMMMMMMMMMMMMMMMKmmMMMMPPPK',
        28: '....................KmmmMMDDKMMMMMMMMMMMMMMMMMMMMMKmmMMMMPPPK',
        29: '...................KMmmmMMDDDKMMMMMMMMMMMMMMMMMMMMKmmMMMMPPPK',
        30: '...................KMmmmMMDDDDKKKKKKKKKKKKMMMMMMMMKmmMMMMPPPK',
        31: '...................KMmmmMMMMMMMMMMMMMMMMMMKKKKKKKKKmmMMMMMMMK',
        32: '...................KMmmmMMMMMMMMMMMMMMMMMMMMK.....KmmMMMMMMMK',
        33: '...................KMmmmPPPPPPWPPPPPPPPPPPMMK.....KKKKKKKKKKK',
        34: '...................KMmmmPPPPPPPPPPPPPPPPPPMMK',
        35: '...................KMmmmMMMMMMMMMMMMMMMMMMMK',
        36: '....................KmmmMMMMMMMMMMMMMMMMMMMK',
        37: '....................KmmmMMMMMMMMMMMMMMMMMMMK',
        38: '....................KmmmMMMMMMMMMMMMMMMMMMmK',
        39: '....................KmmmMMMMMMMMMMMMMMMMMMmK',
        40: '....................KmmmMMMMMMMMMMMMMMMMMMK',
        41: '....................KmmmMMMMMMMMMMMMMMMMMK',
        42: '....................KmmmMMMMMMMMMMMMMMMMMK',
        43: '....................KmmmMMMMMMMMMMMMMMMMMK',
        44: '....................KmDDDDDDDDDDDDDDDDDDDDK',
        45: '....................KmDDDDDDDDDDDDDDDDDDDDK',
        46: '.....................KDDDDDDDDDDDDDDDDDDDDK',
        47: '......................KKmMMMMmKKKKmMMMMmKK',
        48: '.......................KmMMMMmK..KmMMMMmK',
    },
};
characterArt.robothug = makePixelArt('robothug');

// --- Drone de ataque (Neon City) ---
// Esfera escura com um olho vermelho, aletas neon e propulsor: rodeia o jogador e dá um rasante.
pixelCharacters.attackdrone = {
    size: 64,
    legStart: 63,
    palette: {
        K: OUTLINE, D: '#22202e', d: '#3a3850', L: '#6a6880', P: '#ff4dff', C: '#3ff6ff', c: '#b8ffff', R: '#ff2a2a', r: '#ffd0d0', Y: '#ffe34a',
    },
    idle: [
        '...K',
        '..KdK',
        '...KdK',
        '...KdCK',
        '....KCCKK',
        '....KdCddK',
        '.....KdCddK',
        '.....KddCddK',
        '......KdCdddK',
        '......KddCdddKK',
        '.......KdCdddddK',
        '.......KddCdddddK',
        '........KddCdddddK........KKKK',
        '........KddCddddddK..KKKKKPPPPKKKKK',
        '.........KddCddddddKKDDDDPDDDDPDDDDKK',
        '.........KddCddddddDDDDDPDDDDDDPDDDDDKK',
        '..........KddCdddDDDDDDDPDDDDDDPDDDDDDDKK',
        '..........KddCdDDDDDDDDPDDDDDDDDPDDDDDDDDK',
        '...........KddDDDDDDDDDPDDDDDDDDPDDDDDDDDDK',
        '...........KdDDDDDDDDDPDDDDDDDDDDPDDDDDDDDDK',
        '...........KDDDDDDDdddPdddddDDDDDPDDDDDDDDDDK',
        '..........KDDDDDDdLLLLPdddddddDDDPDDDDDDDDDDDK',
        '..........KDDDDdddLLLLPddddddddDDPDDDDDDDDDDDK',
        '.........KDDDDDddddddPddddddddddDDPDDDDDDDDDDDK',
        '.........KDDDDdddddddPddddddddddDDPDDDKKKKDDDDK',
        '........KDDDDDdddddddPdddddddddddDPDKKKKKKKKKDDK',
        '...KKKK.KDDDDDdddddddPdddddddddddDPKKKRRRRRKKKDK',
        'KKKCCCCKDDDDDDddddddddddddddddddDDKKRRRRRRRRRKKDK',
        'CCCCCCCCDDDDDDDddddddPddddddddddDKKRRRRRRRRRRRKDK',
        'ccccCCCCDDDDDDDDdddddPdddddddddDDKKRRRRRrrrRRRKK',
        'ccccccCCDDDDDDDDDddddPdddddddDDDDKRRRRRRrrrrRRKK',
        'ccccccCCDDDDDDDDDDDDdddddddDDDDDDKRRRRRRrrrRRRRK',
        'ccccccCCDDDDDDDDDDDDDPDDDDDDDDDDDKRRRRRRRRRRRRRK',
        'ccccccCCDDDDDDDDDDDDDPDDDDDDDDDDDKRRRRRRRRRRRRKK',
        'ccccCCCCDDDDDDDDDDDDDPDDDDDDDDDDDKKRRRRRRRRRRRKK',
        'CCCCCCCCDDDDDDDDDDDDDPDDDDDDDDDDDKKRRRRRRRRRRRKDK',
        'KKKCCCCKDDDDDDDDDDDDDDDDDDDDDDDDDDKKRRRRRRRRRKKDK',
        '...KKKK.KDDDDDDDDDDDDPDDDDDDDDDDDDPKKKRRRRRKKKDK',
        '........KDDDDDDDDDDDDPDDDDDDDDDDDDPDKKKKKKKKKDDK',
        '.........KDDDDDDDDDDDPDDDDDDDDDDDDPDDDKKKKDDDDK',
        '.........KDDDDDDDDDDDPDDDDDDDDDDDDPDDDDDDDDDDDK',
        '..........KDDDDDDDDDDDPDDDDDDDDDDPDDDDDDDDDDDK',
        '..........KDDDDDDDDDDDPDDDDDDDDDDPDDDDDDDDDDDK',
        '...........KDDDDDDDDDDPDDDDDDDDDDPDDDDDDDDDDK',
        '...........KdDDDDDDDDDPDYDDDDDDDDPDDDDDDDDDK',
        '...........KddDDDDDDDDDPDDDDDYDDPDDDDDDDDDK',
        '..........KdddCDDDDDDDDPDDDDDDDDPDDDDDDDDK',
        '..........KddCdddDDDDDDDPDDDDDDPDDDDDDDKK',
        '.........KdddCdddddDDDDDPDDDDDDPDDDDDKK',
        '.........KddCddddddKKDDDDPDDDDPDDDDKK',
        '........KdddCdddddK..KKKKKPPPPKKKKK',
        '........KddCdddddK........KKKK',
        '.......KdddCddddK',
        '.......KddCddddK',
        '......KddCdddKK',
        '......KddCddK',
        '.....KddCddK',
        '.....KddCdK',
        '....KddCdK',
        '....KdCKK',
        '...KdCCK',
        '...KdCK',
        '..KdKK',
        '...K',
    ],
    attack: {
        17: '..........KddCdDDDDDDDDPDDDDDDDDPDDDDLLLDKK',
        18: '...........KddDDDDDDDDDPDDDDDDDDPDDDDLLLLLLKK',
        19: '...........KdDDDDDDDDDPDDDDDDDDDDPDDDLLLLLLLLKKK',
        20: '...........KDDDDDDDdddPdddddDDDDDPDDDDDDDLLLLLLLKK',
        21: '..........KDDDDDDdLLLLPdddddddDDDPDDDDDDDDDDDKLLLLKKK',
        22: '..........KDDDDdddLLLLPddddddddDDPDDDKKKKKKKDKKKKKKLLK.K',
        23: '.........KDDDDDddddddPddddddddddDDPKKKKKRKKKKK.....KK.KLK',
        24: '.........KDDDDdddddddPddddddddddDDKKRRRRRRRRKKK........K',
        25: '........KDDDDDdddddddPdddddddddddKKRRRRRRRRRRRKK',
        26: '...KKKK.KDDDDDdddddddPddddddddddKKRRRRRRRRRRRRRKK',
        27: 'KKKCCCCKDDDDDDdddddddddddddddddKKRRRRRRRRRRRRRRRK',
        28: 'CCCCCCCCDDDDDDDddddddPdddddddddKKRRRRRRRrrrrRRRRKK',
        29: 'ccccCCCCDDDDDDDDdddddPdddddddddKRRRRRRRRrrrrrRRRRK',
        30: 'ccccccCCDDDDDDDDDddddPdddddddDKKRRRRRRRRrrrrrRRRRK',
        31: 'ccccccCCDDDDDDDDDDDDdddddddDDDKKRRRRRRRRrrrrRRRRRKKKKKKKKKK',
        32: 'ccccccCCDDDDDDDDDDDDDPDDDDDDDDKKRRRRRRRRRRRRRRRRRRRRRRRRRRRK',
        33: 'ccccccCCDDDDDDDDDDDDDPDDDDDDDDKKRRRRRRRRRRRRRRRRRKKKKKKKKKK',
        34: 'ccccCCCCDDDDDDDDDDDDDPDDDDDDDDDKRRRRRRRRRRRRRRRRRK',
        35: 'CCCCCCCCDDDDDDDDDDDDDPDDDDDDDDDKKRRRRRRRRRRRRRRRKK',
        36: 'KKKCCCCKDDDDDDDDDDDDDDDDDDDDDDDKKRRRRRRRRRRRRRRRK',
        37: '...KKKK.KDDDDDDDDDDDDPDDDDDDDDDDKKRRRRRRRRRRRRRKK',
        38: '........KDDDDDDDDDDDDPDDDDDDDDDDDKKRRRRRRRRRRRKK',
        39: '.........KDDDDDDDDDDDPDDDDDDDDDDDDKKRRRRRRRRKKK........K',
        40: '.........KDDDDDDDDDDDPDDDDDDDDDDDDPKKKKKRKKKKK.....KK.KLK',
        41: '..........KDDDDDDDDDDDPDDDDDDDDDDPDDDKKKKKKKDKKKKKKLLK.K',
        42: '..........KDDDDDDDDDDDPDDDDDDDDDDPDDDDDDDDDDDKLLLLKKK',
        43: '...........KDDDDDDDDDDPDDDDDDDDDDPDDDDDDDLLLLLLLKK',
        44: '...........KdDDDDDDDDDPDYDDDDDDDDPDDDLLLLLLLLKKK',
        45: '...........KddDDDDDDDDDPDDDDDYDDPDDDDLLLLLLKK',
        46: '..........KdddCDDDDDDDDPDDDDDDDDPDDDDLLLDKK',
    },
};
characterArt.attackdrone = makePixelArt('attackdrone');

// --- Mosca (Mundo das Teias) ---
// Mosca gorda com olhos compostos vermelhos e asas transparentes: voa em zigue-zague e dá botes.
pixelCharacters.fly = {
    size: 64,
    legStart: 63,
    palette: {
        K: OUTLINE, G: '#2e3a24', g: '#1a2214', H: '#4a6a3a', E: '#c8202a', e: '#ff6a6a', W: '#d8e4f0', w: '#8aa0b8', L: '#3a3028',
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
        '............KKKKKKKKKKKKKKKKKKKKKK',
        '.........KKKWWWWWWWWWWWWWWWWWWWWWWKKK',
        '.......KKWWWWWWWWWWWWWWWWWWWWWWWWWWWWKK',
        '......KWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWK',
        '.....KWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWK',
        '....KWWWWWWWWWWWWWWWwwwWWWWWWWWWWWWWWWWWK',
        '....KWWWWWWWWWWWWWWWWWWwwwwwwWWWWWWWWWWWK',
        '...KWWWWWWWWWWWWWWWWWWWWWWWWWwwwwwwWWWWWK',
        '...KWWWWWwwwWWWWWWWWWWWWWWWWWWWWWWWwwwwWK',
        '....KWWWWWWWwwwwwWWWWWWWWWWWWWWWWWWWWWWK',
        '....KWWWWWWWWWWWWwwwwwwWWWWWWWWWWWWWWKK',
        '.....KWWWWWWWWWWWWWWWWWwwwWWWWWWWWWKK',
        '......KWWWWWWWWWWWWWWWWWWWWWKKKKKKK',
        '.......KKWWWWWWWWWWWWWWWWWKK',
        '.........KKWWWWWWWWWWWWKKK.....KKKK',
        '..........KKKKGGGGGGKKKK....KKKGGGGKKK......KKKKK',
        '........KKGGGGGGGGGGGGGGKKKKGGGGGGGGGGKK..KKEEEEEK',
        '.......KGGGGGGGGGGGGGGGGGGHHHHHHHHGGGGGGKKEEEEEEEEK',
        '......KGggGGGGggGGGGggGGGHHHHHHHHHHHGGGGgEEEEEEEEEEK',
        '.....KGGggGGGGggGGGGggGGGHHHHHHHHHHHGGGggEEEEEEeEEEEK',
        '....KGGGggGGGGggGGGGggGGGHHHHHHHHHHHGGGggEEEEEEEEEEEK',
        '...KGGGGggGGGGggGGGGggGGGGHHHHHHHHHGGGgggEEEeEEEEEEEK',
        '..KGGGGGggGGGGggGGGGggGGGGGGGHHGGGGGGGgggEEEEEEEEEEEK',
        '..KGGGGGggGGGGggGGGGggGGGGGGGGGGGGGGGGgggEEEEEEEEEEgK',
        '..KGGGGGggGGGGggGGGGggGGGGGGGGGGGGGGGGggggEEEEEEEEEgK',
        '..KGGGGGggGGGGggGGGGggGGGGGGGGGGGGGGGGgggggEEEEEEgggK',
        '..KGGGGGggGGGGggGGGGggGGGGGGGGGGGGGGGGggggggggggggggK',
        '..KGGGGGggGGGGggGGGGggGGGGGGGGGGGGGGGGGggggggggggggK',
        '..KGGGGGggGGGGggGGGGggGGGGGGGGGGGGGGGGGggggggggggggK',
        '...KGGGGggGGGGggGGGGggGGGGGGGGGGGGGGGGGGggggggggggK',
        '....KGGGggGGGGggGGGGggGGGGGGGGGGGGGGGGGGKKggggggLK',
        '.....KGGggGGGGggGGGGggGGGGGGGGGGGGGGGGKK..KKKKKKLK',
        '......KGggGGGGggGGGGggGGGGGGKKKGGGGKKK..........KLK',
        '.......KGGGGGGGGGGGGGGGGGGKLK..KKKKLK............KLK',
        '........KKKGGGGGGGGGGGGGKKKLK....KLK..............KLK',
        '...........KKKKGGGGLLKKK..KLK....KLK...............K',
        '...............KKKKLK....KLK.....KLK',
        '..................KLK....KLK....KLK',
        '..................KLK....KLK....KLK',
        '.................KLK.....KLK....KLK',
        '.................KLK....KLK.....KLK',
        '.................KLK....KLK....KLK',
        '.................KLK....KLK....KLK',
        '................KLK.....KLK....KLK',
        '.................K.......K......K',
    ],
    attack: {
        13: '............KKKKKKKKKK..KKKKKKKKKK',
        14: '.........KKKWWWWWWWWWWKKWWWWWWWWWWKKK',
        15: '.......KKWWWWWWWWWWWWWWWWWWWWWWWWWWWWKK',
        16: '......KWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWK',
        17: '.....KWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWK',
        18: '....KWWWWWWWWWWWWWWWwwWWWWWWWWWWWWWWWWWWK',
        19: '....KWWWWWWWWWWWWWWWWWwwwwwwWWWWWWWWWWWWK',
        20: '...KWWWWWWWWWWWWWWWWWWWWWWWWwwwwwwWWWWWWK',
        21: '...KWWWWWwwWWWWWWWWWWWWWWWWWWWWWWWwwwwwWK',
        22: '...KWWWWWWWwwwwwwWWWWWWWWWWWWWWWWWWWWWWK',
        23: '....KWWWWWWWWWWWWwwwwwWWWWWWWWWWWWWWWWK',
        24: '.....KWWWWWWWWWWWWWWWWwwwwWWWWWWWWWKKK',
        25: '......KWWWWWWWWWWWWWWWWWWWWWKKKKKKK',
        26: '.......KWWWWWWWWWWWWWWWWWWKK',
        27: '........KKKWWWWWWWWWWWWWKK',
        28: '...........KKKKKKKKKKKKK',
        29: '',
        30: '..............KKKKKK...........KKKK',
        31: '..........KKKKGGGGGGKKKK....KKKGGGGKKK.........KKKKK',
        32: '........KKGGGGGGGGGGGGGGKKKKGGGGGGGGGGKK.....KKEEEEEK',
        33: '.......KGGGGGGGGGGGGGGGGGGHHHHHHHHGGGGGGK..KKEEEEEEEEK',
        34: '......KGggGGGGggGGGGggGGGHHHHHHHHHHHGGGGGKKgEEEEEEEEEEK',
        35: '.....KGGggGGGGggGGGGggGGGHHHHHHHHHHHGGGGGGggEEEEEEeEEEEK',
        36: '....KGGGggGGGGggGGGGggGGGHHHHHHHHHHHGGGGGggEEEEEEEEEEEEK',
        37: '...KGGGGggGGGGggGGGGggGGGGHHHHHHHHHGGGGGGggEEEEeEEEEEEEK',
        38: '..KGGGGGggGGGGggGGGGggGGGGGGGHHGGGGGGGGGGgggEEEEEEEEEEEK',
        39: '..KGGGGGggGGGGggGGGGggGGGGGGGGGGGGGGGGGGGgggEEEEEEEEEEgK',
        40: '..KGGGGGggGGGGggGGGGggGGGGGGGGGGGGGGGGGGGggggEEEEEEEEEgK',
        41: '..KGGGGGggGGGGggGGGGggGGGGGGGGGGGGGGGGGGGgggggEEEEEEgggK',
        42: '..KGGGGGggGGGGggGGGGggGGGGGGGGGGGGGGGGGGGggggggggggggggK',
        43: '..KGGGGGggGGGGggGGGGggGGGGGGGGGGGGGGGGGGGgggggggggggggK',
        44: '..KGGGGGggGGGGggGGGGggGGGGGGGGGGGGGGGGGGGGggggggggggLKK',
        45: '...KGGGGggGGGGggGGGGggGGGGGGGGGGGGGGGGGGGKKgggggggggKLLK',
        46: '....KGGGggGGGGggGGGGggGGGGGGGGGGGGGGGGGGK..KKggggggK.KKLKK',
        47: '.....KGGggGGGGggGGGGggGGGGGGGGGGGGGGGGKK.....KKKKKK....KLLK',
        48: '......KGggGGGGggGGGGggGGGGGGKKKGGGGKKK..................KKLK',
        49: '.......KGGGGGGGGGGGGGGGGGGKLK..KKKKLK.....................KLK',
        50: '........KKKGGGGGGGGGGGGGKK.KLK....KLK......................K',
        51: '...........KKKKGGGGKKLKK...KLK....KLK',
        52: '...............KKKK.KLK.....KLK....KLK',
        53: '.....................KLK....KLK....KLK',
        54: '.....................KLK....KLK....KLK',
        55: '.....................KLK....KLK.....KLK',
        56: '.....................KLK.....KLK....KLK',
        57: '......................KLK....KLK....KLK',
        58: '......................KLK....KLK....KLK',
        59: '......................KLK....KLK.....KLK',
        60: '.......................K......K.......K',
    },
};
characterArt.fly = makePixelArt('fly');

// --- Aranha tecelã (Mundo das Teias) ---
// Aranha grande com desenho neon roxo no abdômen: fica longe e atira teia (deixa lento).
pixelCharacters.webspider = {
    size: 64,
    legStart: 63,
    palette: {
        K: OUTLINE, B: '#2a1e3a', b: '#1a1226', H: '#4a3a64', V: '#b06bff', v: '#7a3ac0', R: '#ff3b3b', W: '#e8e4f4', L: '#3a2a4e',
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
        '',
        '',
        '',
        '................KKKKKKKK',
        '.............KKKBBBBBBBBKKK',
        '...........KKBBBBBBBBBBBBBBKK',
        '..........KBBBHHHHHHBBBBBBBBBK',
        '.........KBBHHHHHHHHHHBBBBBBBBK',
        '........KBBHHHHHHHHHHHHBBBBBBBBK',
        '.......KBBHHHHHHHHHHHHHHBBBBBBBBK......KK.......KKK',
        '......KBBBHHHHHHHHHHHHHHBBBBBBBBBK....KbbK.....KbbbK',
        '......KBBBBHHHHHHHHHHHHBBBBBBLLBBK.KKKbbbbK..KKLLbbbK',
        '.....KBBBBBBHHHHHHVVVHBBBBBBLLLLBBKBBBBBBbKKKbLLLLbbK',
        '.....KBBBBBBBBHHHHVVVBBBBBBBLLLLBBBBBBBBBBBBbLLLLLbbK',
        '.....KBBBBBBBVVVBBVVVBBVVVBBLLLLLHHHHHHBBBBBLLLLLLbbK',
        '.....KBBBBBBBVVVBBBBBBBVVVBBLLLLLLHHHHHHBRBLLLLLLLbbbK',
        '.....KBBBBBBBVVVBBBBBBBVVVBBLLLLLLLHHHHHBBLLLLLLLLLbbK',
        '.....KBBBBBBBBBBBBVVVBBBBBBBLLLLLLLHHHHBBLLLLLBKLLLbbK',
        '......KBBBBBBBBBBBVVVBBBBBBLLLLBLLLLBBBBLLLLLBBKLLLbbK',
        '......KBvBBBBBBBBBVVVBBBBBBLLLBBBLLLLBBLLLLLRBRKLLLLbbK',
        '.......KBBBBBBBBBBBBBBBBBBBLLLBBBBLLLLLLLLLBBBBKLLLLbbK',
        '........KBBBBBBBBBBBBBBBBBBLLLBBBBLLLLLLLLBBBBK.KLLLbbK',
        '........KbBBBBBBBBBBBBBBBBBLLLBBBBBLLBBLLBBBBLLKKLLLbbbK',
        '........KbbBBBBBBBBBBBBBBBLLLLKBBBBBBBBBBBLLBLLKKLLLLbbK',
        '........KbbbKBBBBBBBBBBBBBLLLK.KBBBBBBBBBBLLKLLK.KLLLbbK',
        '........KbbK.KKKBBBBBBBBKKLLLK..KKKBBBBBBbLLKLLK.KLLLbbK',
        '.......KbbbK....KKbbbKKK.KLLLK.....KKKKKKbLLKKK..KLLLLbbK',
        '.......KbbbK.....KbbK....KLLLK...........KbbK....KLLLLbbK',
        '.......KbbbK....KbbbK...KLLLLK...........KbbbK....KLLLbbK',
        '.......KbbK.....KbbbK...KLLLK............KbbbK....KLLLbbK',
        '......KbbbK.....KbbbK...KLLLK............KbbbK....KLLLLbbK',
        '......KbbbK.....KbbbK...KLLLK............KbbbK.....KLLLbbK',
        '......KbbbK.....KbbbK...KLLLK............KbbbK.....KLLLbbK',
        '......KbbK......KbbK...KLLLLK.............KbbK.....KLLLLbK',
        '.......KK........KK....KLLLLK..............KK......KLLLLK',
        '........................KLLK........................KLLK',
        '.........................KK..........................KK',
    ],
    attack: {
        23: '................KKKKKKKK',
        24: '.............KKKBBBBBBBBKKK',
        25: '...........KKBBBBBBBBBBBBBBKK',
        26: '..........KBBBHHHHHHBBBBBBBBBK',
        27: '.........KBBHHHHHHHHHHBBBBBBBBK',
        28: '........KBBHHHHHHHHHHHHBBBBBBBBK',
        29: '.......KBBHHHHHHHHHHHHHHBBBBBBBBK',
        30: '......KBBBHHHHHHHHHHHHHHBBBBBBBBBK',
        31: '......KBBBBHHHHHHHHHHHHBBBBBBBBBBK',
        32: '.....KBBBBBBHHHHHHVVVHBBBBBBBBBBBBK',
        33: '.....KBBBBBBBBHHHHVVVBBBBBBBBBBBBBK',
        34: '.....KBBBBBBBVVVBBVVVBBVVVBBBBBBBBK....KK.......KKK',
        35: '.....KBBBBBBBVVVBBBBBBBVVVBBBBBBBBK...KbbK.....KbbbK',
        36: '.....KBBBBBBBVVVBBBBBBBVVVBBBLLBBBKKKKbbbbK..KKLLbbbK',
        37: '.....KBBBBBBBBBBBBVVVBBBBBBBLLLLBBKBBBBBBbKKKbLLLLbbK',
        38: '......KBBBBBBBBBBBVVVBBBBBBBLLLLBBBBBBBBBBBBbLLLLLbbK',
        39: '......KBvBBBBBBBBBVVVBBBBBBBLLLLLHHHHHHBBBBBLLLLLLbbK',
        40: '.......KBBBBBBBBBBBBBBBBBBBBLLLLLLHHHHHHBRBLLLLLLLbbbK',
        41: '......KWKBBBBBBBBBBBBBBBBBBBLLLLLLLHHHHHBBLLLLLLLLLbbK',
        42: '......KWKKBBBBBBBBBBBBBBBBBBLLLLLLLHHHHBBLLLLLBKLLLbbK',
        43: '.....KWK..KBBBBBBBBBBBBBBBBLLLLBLLLLBBBBLLLLLBBKLLLbbK',
        44: '.....KWK.KbbbBBBBBBBBBBBBBBLLLBBBLLLLBBLLLLLRBRKLLLLbbK',
        45: '.....KWK.KbbbKKKBBBBBBBBKKKLLLBBBBLLLLLLLLLBBBBKLLLLbbK',
        46: '....KWK..KbbbK..KKKbbbKK..KLLLBBBBLLLLLLLLBBBBK.KLLLbbK',
        47: '....KWK.KbbbK....KbbbK....KLLLBBBBBLLBBLLBBBBLLKKLLLbbbK',
        48: '...KWK..KbbbK....KbbbK...KLLLLKBBBBBBBBBBBLLBLLKKLLLLbbK',
        49: '...KWK..KbbbK....KbbbK...KLLLK.KBBBBBBBBBBLLKLLK.KLLLbbK',
        50: '...KWK..KbbK.....KbbbK...KLLLK..KKKBBBBBBbLLKLLK.KLLLbbK',
        51: '..KWK..KbbbK.....KbbbK...KLLLK.....KKKKKKbLLKKK..KLLLLbbK',
        52: '..KWK..KbbbK.....KbbK....KLLLK...........KbbK....KLLLLbbK',
        53: '...K...KbbbK....KbbbK...KLLLLK...........KbbbK....KLLLbbK',
    },
};
characterArt.webspider = makePixelArt('webspider');

// --- Velha dos gatos (Casa do Gato) ---
// Senhora de coque grisalho, óculos, xale rosa e bolsa: arremessa dois gatos e depois corre atrás com a bolsada.
pixelCharacters.catlady = {
    size: 64,
    legStart: 52,
    palette: {
        K: OUTLINE, H: '#d0d0d8', h: '#9898a8', S: '#ecc4a4', s: '#c89878', P: '#c0508a', p: '#8a2a5a', D: '#5a3a72', d: '#3e2650', B: '#8a4a2a', b: '#5e2e18', G: '#d8e8f0', W: '#ffffff', O: '#e8a030', o: '#b06a18',
    },
    idle: [
        '',
        '......................KKKK',
        '.....................KHHHHKKKKKK',
        '....................KHHHHHHHHHHHK',
        '...................KHHHHHHHHHHHHHK',
        '...................KHHHhHHHHHHHHHHK',
        '...................KHHHHHHHHHHHHHHHKK',
        '...................KHHHHHhHHHHHHHHHSSK',
        '....................KHHHHHHHHHHHHHHSSSK',
        '.....................KHHHHHHHHHHHHHSSSSK',
        '......................KKHHHHHHHHHHHSSSSSK',
        '........................KHHHHHHHHHHSSSSSSK',
        '.........................KHHHHHHSSSSSSSSSK',
        '..........................KSSSSSSSSKKKKKKK',
        '..........................KSssSSSSSSGGSGGK',
        '..........................KSssSSSSSSGGSGGK',
        '..........................KSssSSSSSSSSSSSsK',
        '...........................KssSSSSSSSSSSKK',
        '...........................KssSSSSSSSssssK',
        '............................KKSSSSSSSSKKK',
        '..............................KSSSSSSK',
        '....................KKKKKKKKKKKKKKKKKKKKKK',
        '...................KPPPPPPPPPPPPPPPPPPPPPPK',
        '...................KPPPPPPPPPPPPPPKPPKPPPPK',
        '...................KPPPPPPPPPPPPPPPPPPPPPPK',
        '..................KPPPPPPPPPPPPPPPPPPPKPPPPK',
        '..................KPPPPPPPPPPPPPPPKPPPKPPPPK',
        '..................KPPPPPPPPPPPPPPPKPPPPPPPPK',
        '..................KPPPPPPPPPPPPPPPKPPPPKPPPK',
        '..................KPPPPPPPPPPPPPPPPKPPPKPPPK',
        '..................KPPPPPPPPPPPPPPPPKPPPPPPPK',
        '.................KPPPPPPPPPPPPPPPPPKPPPPKPPPK',
        '.................KPPPPPPPPPPPPPPPPPPPPPPKPPPK',
        '.................KPPppPPPPPPPPPPPPPPKPPPKPppK',
        '..................KKPPpppPPPPPPPPPPPKPPPPKKK',
        '....................KDDPPppPPPPPPPPPpPPPPK',
        '....................KDDDDDPpppPPPpppDKPPPK',
        '....................KDDDDDDDDPpppDDDDKPSSSS',
        '....................KdddddddddddddddddPSSSSK',
        '....................KDDDDDDDDDDDDDDDDDKSSSS',
        '....................KDDDDDDDDDDDDDDDDDDSSbS',
        '...................KDDDDDDDDDDDDDDDDDDDDDDb',
        '...................KDDDDDDDDDDDDDDDDDDDKKKKKKKKKK',
        '...................KDDDDDDDDDDDDDDDDDDDKbbbbbbbbK',
        '...................KDDDDDDDDDDDDDDDDDDDKbbbbbbbbK',
        '...................KDDDDDDDDDDDDDDDDDDDKBBBBBBBBK',
        '...................KDddddddddddddddddddKBBBOBBBBK',
        '...................KDDDDDDDDDDDDDDDDDDDKBBBBBBBBK',
        '...................KDDDDDDDDDDDDDDDDDDDKBBBBBBBBK',
        '..................KDDDDDDDDDDDDDDDDDDDDKBBBBBBBBK',
        '..................KDDDDDDDDDDDDDDDDDDDDKBBBBBBBBK',
        '..................KDDDDDDDDDDDDDDDDDDDDKKKKKKKKKK',
        '..................KDDDDDDDDDDDDDDDDDDDDDDDDDK',
        '...................KKKKKKKsssKKKKKsssKKKKKKK',
        '.........................KsssK...KsssK',
        '.........................KsssK...KsssK',
        '.........................KsssK...KsssK',
        '........................KKsssK...KsssKK',
        '.......................KbbbbbbK.KbbbbbbK',
        '.......................KbbbbbbK.KbbbbbbK',
        '.......................KbbbbbbK.KbbbbbbK',
        '........................KKKKKK...KKKKKK',
    ],
    attack: {
        16: '..........................KSssSSSSSSSSSSSsK....KKSSSS',
        17: '...........................KssSSSSSSSSSSKK...KKPPSSSS',
        18: '...........................KssSSSSSSSssssK.KKPPPPSSbS',
        19: '............................KKSSSSSSSSKKKKKPPPPPPSSSb',
        20: '..............................KSSSSSSK.KKPPPPPPPPKK..b',
        21: '....................KKKKKKKKKKKKKKKKKKKPPPPPPPPKK...KKKKKKKKKK',
        22: '...................KPPPPPPPPPPPPPPPKKPPPPPPPPKK.....KbbbbbbbbK',
        23: '...................KPPPPPPPPPPPPPPKPPPPPPPPKK.......KbbbbbbbbK',
        24: '...................KPPPPPPPPPPPPPPPPPPPPPKK.........KBBBBBBBBK',
        25: '..................KPPPPPPPPPPPPPPPPPPPPKKPPK........KBBBOBBBBK',
        26: '..................KPPPPPPPPPPPPPPPKPPKKPPPPK........KBBBBBBBBK',
        27: '..................KPPPPPPPPPPPPPPPPPPPPPPPPK........KBBBBBBBBK',
        28: '..................KPPPPPPPPPPPPPPPPPPPPPPPPK........KBBBBBBBBK',
        29: '..................KPPPPPPPPPPPPPPPPPPPPPPPPK........KBBBBBBBBK',
        30: '..................KPPPPPPPPPPPPPPPPPPPPPPPPK........KKKKKKKKKK',
        31: '.................KPPPPPPPPPPPPPPPPPPPPPPPPPPK',
        32: '.................KPPPPPPPPPPPPPPPPPPPPPPPPPPK',
        33: '.................KPPppPPPPPPPPPPPPPPPPPPPPppK',
        34: '..................KKPPpppPPPPPPPPPPPPPPpppKK',
        35: '....................KDDPPppPPPPPPPPPpppDDK',
        36: '....................KDDDDDPpppPPPpppDDDDDK',
        37: '....................KDDDDDDDDPpppDDDDDDDDKK',
        38: '....................KddddddddddddddddddddddK',
        39: '....................KDDDDDDDDDDDDDDDDDDDDDK',
        40: '....................KDDDDDDDDDDDDDDDDDDDDDK',
        41: '...................KDDDDDDDDDDDDDDDDDDDDDDK',
        42: '...................KDDDDDDDDDDDDDDDDDDDDDDK',
        43: '...................KDDDDDDDDDDDDDDDDDDDDDDK',
        44: '...................KDDDDDDDDDDDDDDDDDDDDDDDK',
        45: '...................KDDDDDDDDDDDDDDDDDDDDDDDK',
        46: '...................KDddddddddddddddddddddddK',
        47: '...................KDDDDDDDDDDDDDDDDDDDDDDDK',
        48: '...................KDDDDDDDDDDDDDDDDDDDDDDDK',
        49: '..................KDDDDDDDDDDDDDDDDDDDDDDDDK',
        50: '..................KDDDDDDDDDDDDDDDDDDDDDDDDDK',
        51: '..................KDDDDDDDDDDDDDDDDDDDDDDDDDK',
    },
};
characterArt.catlady = makePixelArt('catlady');

// =====================================================================
// Tipos (vida e dano da sala 1; a sala multiplica)
// =====================================================================
Object.assign(ENEMY_TYPES, {
    // Neon City
    robothug: { name: 'Androide', hp: 100, damage: 10, speed: 1.9, radius: 14, height: 58, reach: 26, windup: 20, cooldown: 55, push: 4 },
    attackdrone: { name: 'Drone de ataque', hp: 55, damage: 11, speed: 2.6, radius: 13, height: 56, windup: 32, cooldown: 110, ai: 'drone', hover: 22 },
    // Mundo das Teias
    fly: { name: 'Mosca', hp: 35, damage: 6, speed: 3.0, radius: 11, height: 50, reach: 18, windup: 12, cooldown: 40, push: 2, lunge: 6, ai: 'fly', hover: 18 },
    webspider: { name: 'Aranha tecelã', hp: 75, damage: 8, speed: 1.7, radius: 16, height: 60, windup: 28, cooldown: 100, shotSpeed: 8, near: 140, far: 220, shot: 'web' },
    // Casa do Gato
    catlady: { name: 'Velha dos gatos', hp: 70, damage: 9, speed: 1.5, chaseSpeed: 2.5, radius: 13, height: 56, reach: 26, windup: 22, cooldown: 60, push: 4, ai: 'catlady', cats: 2 },
});

// =====================================================================
// Elites de tema: a versão gigante de um inimigo do mundo, com outras cores. Batem de perto como a Abominação
// (pancada no chão marcada em volta e investida em linha reta até a parede; brute: true).
// =====================================================================
Object.assign(ELITE_TYPES, {
    crusher: { name: 'Esmagador', hp: 950, damage: 16, speed: 1.5, radius: 28, height: 116, reach: 40, windup: 26, cooldown: 70, push: 6, brute: true },
    huntress: { name: 'Aranha caçadora', hp: 800, damage: 14, speed: 2.0, radius: 34, height: 120, reach: 40, windup: 22, cooldown: 60, push: 5, brute: true },
    tomcat: { name: 'Gatão', hp: 900, damage: 15, speed: 1.8, radius: 28, height: 104, reach: 40, windup: 24, cooldown: 65, push: 6, brute: true },
    eldergolem: { name: 'Golem ancião', hp: 1100, damage: 18, speed: 1.2, radius: 30, height: 124, reach: 42, windup: 30, cooldown: 80, push: 7, brute: true },
});
// Desenho: o do inimigo comum, com outra paleta (o tamanho vem da altura da elite)
function eliteVariant(name, base, palette) {
    pixelCharacters[name] = { ...pixelCharacters[base], palette: { ...pixelCharacters[base].palette, ...palette } };
    characterArt[name] = makePixelArt(name);
}
// Esmagador (Neon City): androide gigante de aço escuro, neon laranja e viseira amarela
eliteVariant('crusher', 'robothug', { M: '#6a7488', m: '#3a4252', D: '#1c2028', P: '#ff8a2a', p: '#b85a10', R: '#ffe34a', r: '#fff6c0' });
// Aranha caçadora (Teias): preta e vermelha, com a ampulheta no abdômen e olhos amarelos
eliteVariant('huntress', 'webspider', { B: '#2a0e10', b: '#160608', H: '#5a1e22', V: '#ff3b3b', v: '#a01a1a', R: '#ffe34a', L: '#4a1a1e' });
// Gatão (Casa do Gato): gato laranja enorme com coleira ciano
eliteVariant('tomcat', 'alleycat', { F: '#e8902a', f: '#b0601a', S: '#f0a848', W: '#ffd08a', M: '#e8902a', Y: '#7aff4a', C: '#f4f0e8', c: '#c0b8a8', R: '#3ff6ff', r: '#1a9aaa', T: '#5a3a20' });
// (o Golem ancião, da Montanha, fica no montanha.js: o desenho do Golem é de lá)

// Drone: rodeia o jogador a uma distância, avisa (o olho cresce) e dá um rasante reto que machuca quem estiver no caminho
const DRONE_ORBIT = 170, DRONE_DIVE_SPEED = 10, DRONE_DIVE_STEPS = 24;
// Mosca: zigue-zague enquanto vem; perto, dá o bote
const FLY_WOBBLE = 1.6;
// Velha dos gatos: arremessa os gatos de longe; depois corre atrás com a bolsada
const CATLADY_THROW_RANGE = 260, CAT_FLIGHT = 42, CAT_ARC = 90, CAT_HP = 0.6, CAT_DAMAGE = 0.7, CAT_LAND_DAMAGE = 6; // o gato arremessado é mais fraco

// =====================================================================
// Comportamentos
// =====================================================================
const themedThinkBase = DistrictEnemy.prototype.think;
DistrictEnemy.prototype.think = function (target, dir, d) {
    const ai = this.type.ai;
    if (this.type.hover) { this.vz = 0; this.z = this.type.hover + Math.sin((district ? district.steps : 0) * 0.15 + this.strafeSign * 2) * 3; }
    if (ai === 'drone') return this.thinkDrone(target, dir, d);
    if (ai === 'fly' && this.mobState === 'chase') return this.thinkFly(target, dir, d);
    if (ai === 'catlady' && this.mobState === 'chase' && this.catsLeft !== 0) return this.thinkCatLady(target, dir, d);
    return themedThinkBase.call(this, target, dir, d);
};

DistrictEnemy.prototype.thinkDrone = function (target, dir, d) {
    if (this.dive) {
        const s = this.dive;
        this.x += s.dir.x * DRONE_DIVE_SPEED;
        this.y += s.dir.y * DRONE_DIVE_SPEED;
        this.moveX = s.dir.x * DRONE_DIVE_SPEED; this.moveY = s.dir.y * DRONE_DIVE_SPEED;
        for (const p of fighters) {
            if (p.isMob || !alive(p) || s.hit.has(p)) continue;
            if (Math.hypot(p.x - this.x, p.y - this.y) > this.radius + p.radius + 6) continue;
            s.hit.add(p);
            const defended = p.takeDamage(this.damage, {}, this);
            if (!defended) { p.push(s.dir, 5); this.onHitPlayer(this.damage); }
        }
        if (--s.t <= 0) {
            this.dive = null;
            this.mobState = 'recover'; this.mobTimer = 24;
            this.isAttacking = false; this.attackWindup = 0;
            this.mobCooldown = this.type.cooldown * (0.85 + Math.random() * 0.3);
        }
        return;
    }
    if (this.mobState === 'windup') {
        // mira até o fim do aviso e então desce
        this.attackWindup = this.mobTimer;
        this.diveDir = dir;
        if (--this.mobTimer <= 0) {
            this.attackWindup = 0; this.attackAge = 2;
            this.dive = { dir: this.diveDir, t: DRONE_DIVE_STEPS, hit: new Set() };
            sfx.play('vex_step');
        }
        return;
    }
    if (this.mobState === 'recover') {
        if (--this.mobTimer <= 0) { this.mobState = 'chase'; this.isAttacking = false; }
        return;
    }
    if (d < DRONE_ORBIT + 90 && this.mobCooldown <= 0) { this.startWindup(); return; }
    // rodeia: chega até a distância da órbita e anda de lado
    if (Math.random() < 0.01) this.strafeSign *= -1;
    const radial = d > DRONE_ORBIT + 20 ? 1 : d < DRONE_ORBIT - 20 ? -0.8 : 0;
    const mx = dir.x * radial - dir.y * this.strafeSign * 0.8, my = dir.y * radial + dir.x * this.strafeSign * 0.8;
    this.walk(normalize(mx, my), 1);
};

DistrictEnemy.prototype.thinkFly = function (target, dir, d) {
    if (d <= this.type.reach + this.radius + target.radius + 10 && this.mobCooldown <= 0) { this.startWindup(); return; }
    // zigue-zague: anda para o jogador balançando de lado (e troca de lado de vez em quando)
    this.flyPhase = (this.flyPhase || Math.random() * 6) + 0.18;
    const side = Math.sin(this.flyPhase) * FLY_WOBBLE;
    this.walk(normalize(dir.x - dir.y * side, dir.y + dir.x * side), 1);
};

DistrictEnemy.prototype.thinkCatLady = function (target, dir, d) {
    if (this.catsLeft === undefined) this.catsLeft = this.type.cats;
    // ainda com gatos: fica a uma distância e arremessa
    if (d <= CATLADY_THROW_RANGE && this.mobCooldown <= 0) { this.startWindup(); return; }
    if (d > CATLADY_THROW_RANGE - 30) this.walk(dir, 1);
    else if (d < 150) this.walk({ x: -dir.x, y: -dir.y }, 0.8);
};

// Golpe: a aranha atira teia; a velha, enquanto tem gatos, arremessa um
const themedStrikeBase = DistrictEnemy.prototype.strike;
DistrictEnemy.prototype.strike = function (target) {
    if (this.type.ai === 'catlady' && this.catsLeft > 0) {
        this.recoverFromStrike();
        throwCat(this, target);
        this.catsLeft--;
        if (this.catsLeft === 0) {
            // sem gatos: agora corre atrás
            this.speed = this.type.chaseSpeed * (0.9 + Math.random() * 0.2);
            floatingTexts.push(new FloatingText(this.x, this.y - this.height - 10, 'VOLTA AQUI!', '#ff6bb0'));
            this.mobCooldown = 40;
        } else this.mobCooldown = 45;
        return;
    }
    if (this.type.shot === 'web') {
        this.recoverFromStrike();
        this.mobCooldown = this.type.cooldown * (0.85 + Math.random() * 0.3);
        if (alive(target)) projectiles.push(new Projectile(this, 'web', this.damage, directionTo(this, target), this.type.shotSpeed));
        sfx.play('web_shot');
        return;
    }
    return themedStrikeBase.call(this, target);
};

DistrictEnemy.prototype.recoverFromStrike = function () {
    this.attackWindup = 0;
    this.attackAge = 2;
    this.mobState = 'recover';
    this.mobTimer = 16;
};

// =====================================================================
// Gatos arremessados: voam em arco até onde o jogador estava; ao cair, viram gatos capangas (um pouco mais fracos)
// =====================================================================
function throwCat(lady, target) {
    const d = district;
    if (!d) return;
    d.thrownCats = d.thrownCats || [];
    const tx = Math.max(arena.left + 20, Math.min(arena.right - 20, target.x + (Math.random() - 0.5) * 40));
    const ty = Math.max(arena.top + 20, Math.min(arena.bottom - 20, target.y + (Math.random() - 0.5) * 30));
    d.thrownCats.push({ x0: lady.x + lady.facing * 14, y0: lady.y, tx, ty, t: 0, spin: lady.facing });
    sfx.play('swing');
    floatingTexts.push(new FloatingText(lady.x, lady.y - lady.height - 10, 'MIAU!', '#ffb347'));
}

function updateThrownCats() {
    const d = district;
    if (!d.thrownCats || !d.thrownCats.length) return;
    for (const c of d.thrownCats) {
        if (++c.t < CAT_FLIGHT) continue;
        c.done = true;
        // a sala acabou com o gato no ar: ele cai e foge
        if (d.phase !== 'fight') { for (let i = 0; i < 6; i++) particles.push(new Particle(c.tx, c.ty - 8, '#e8a030', 0, { x: (Math.random() - 0.5) * 3, y: -Math.random() * 2 })); continue; }
        for (const p of fighters) {
            if (p.isMob || !alive(p) || Math.hypot(p.x - c.tx, p.y - c.ty) > p.radius + 18) continue;
            p.takeDamage(Math.round(CAT_LAND_DAMAGE * d.scale.damage), {}, null);
        }
        const cat = new DistrictEnemy('alleycat', c.tx, c.ty, d.scale);
        cat.maxHealth = cat.health = Math.round(cat.maxHealth * CAT_HP);
        cat.damage = Math.round(cat.damage * CAT_DAMAGE);
        cat.spawnTimer = 0;
        cat.mobCooldown = 20;
        fighters.push(cat);
        sfx.play('craque_kick');
    }
    d.thrownCats = d.thrownCats.filter(c => !c.done);
}

function drawThrownCats() {
    const d = district;
    for (const c of d.thrownCats || []) {
        const k = c.t / CAT_FLIGHT;
        const x = c.x0 + (c.tx - c.x0) * k, y = c.y0 + (c.ty - c.y0) * k, z = Math.sin(k * Math.PI) * CAT_ARC + 10;
        ctx.save();
        ctx.fillStyle = 'rgba(5, 0, 15, 0.4)';
        ctx.beginPath(); ctx.ellipse(x, y, 12 * (0.6 + 0.4 * k), 4, 0, 0, Math.PI * 2); ctx.fill();
        // onde vai cair
        ctx.strokeStyle = 'rgba(255, 179, 71, 0.6)';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.ellipse(c.tx, c.ty, 18, 7, 0, 0, Math.PI * 2); ctx.stroke();
        const h = 34;
        ctx.translate(x, y - z);
        ctx.rotate(c.spin * k * Math.PI * 2.5);
        if (c.spin < 0) ctx.scale(-1, 1);
        characterArt.alleycat(ctx, -h / 4, -h / 2, h / 2, h, { spriteFrame: 'attack', walkFrame: null });
        ctx.restore();
    }
}

// Ligados nos perigos dos chefes (atualizados e desenhados a cada passo do distrito)
const themedUpdateHazardsBase = updateBossHazards;
updateBossHazards = function () {
    themedUpdateHazardsBase();
    updateThrownCats();
};
const themedDrawHazardsBase = drawBossHazards;
drawBossHazards = function () {
    themedDrawHazardsBase();
    drawThrownCats();
};
