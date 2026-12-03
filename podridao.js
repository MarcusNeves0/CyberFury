// --- Distrito Zero: Rottenness, o mundo podre ---
// Salas cheias de piscinas de podridão: dentro delas o jogador perde vida aos poucos e, com mais de 4 s seguidos,
// morre. Inimigos: Zumbi derretido e Larva; elite: Abominação; chefe: Rei Podre.
// Carregado depois do vendedores.js (estende o desenho por cima dos lutadores, que é de lá).

// --- Larva (Rottenness) ---
// Larva gorda de boca redonda: rápida e fraca, dá botes.
pixelCharacters.rotmaggot = {
    size: 64,
    legStart: 56,
    palette: {
        K: OUTLINE, g: '#5c7030', F: '#d8c8a0', f: '#a08c60', P: '#8a4a7a', R: '#c83a3a', r: '#6a1420', W: '#efe6c4', t: '#6ab81a',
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
        '',
        '',
        '',
        '',
        '',
        '',
        '....................................KKKKKKKKKKKKK',
        '............................KKKKKK.KfWWWWWWffffffKK',
        '..........................KKfWWWWWKfFFFFFfFFFFFFFFfK',
        '........................KKfWFFFFFFWFFFFFfFFFFFFFRRFfK',
        '.....................KKKfWFfFFFFFFFFfFFfFFFRRFFFRRFFfK',
        '..................KKKfWWFFFfFFFFFFFFfFFfFFFRRFFFFFFFfK',
        '................KKfWWFFFFFFfttttFFFFfFfFFFFFFFFFFFFFFfK',
        '...............KfWfFFFFFFFFfttttFFFFfFfFFFFFFFWrrWrrFfK',
        '.............KKfFFfFFFFFFFFfFFFFFFFFfFfFFFFFFFrrrrrrFfK',
        '..........KKKfWFFFfFFFFFFFFfFFFFFFFFfFfFFFFFFrrrrrrrWfK',
        '.........KfWWFFFFFfFFFFFFFFfFFFFFFFFfFffFFFFFrrrrrrrrfK',
        '........KfFFFFttttfFFFFFFFFfFFFFFFFFfFffFFFFFrrrrrrrrfK',
        '.......KfFFFFFttttfFFFFFFFFfFFFFFFFFfFFffFFFFrrrrrrrWK',
        '.......KfFFFFFFFFFfFFFFFFFFfFFFFFFFFfFFfffFFFFrrrrrrfK',
        '......KfFFFFFFFFFFfFFFFFFFFfFFFFFFFFfFFFffffffWrrrrrK',
        '......KfFFFFFFFFFFfFFFFFFFFfFFFFFFFFfFFFFffffffffWfK',
        '......KfFFFFFFFFFFfFFFFFFFFfFFFFttttfFFFFFFffffffFK',
        '......KfFFFFFFFFFFfFFFttttFfFFFFttttfFFFFFFFFFFFFfK',
        '.......KfFFFFFFFFFfFFFttttFfFFFFFFFFfFFFFFFFFFFffK',
        '.......KfFFFFFFFFFfFFFFFFFFfFFFFFFFFfFFFFFFFFFfKK',
        '........KfFFFFFFFFfFFFFFFFffFFFFFFffffffffffffK',
        '.........KfffFFffffffFFfffKKffffffKKKKKKKKKKKK',
        '..........KKKffKKKKKKffKKK..KKKKKK',
        '.............KK......KK',
    ],
    attack: {
        30: '................................................KKKKKK',
        31: '.......................................KKKKKKKKKffffffKK',
        32: '.....................................KKfWWWWWWfFFFFFFFFfK',
        33: '....................................KfWFFFFFFfFFFFFFFRRFfK',
        34: '...................................KfFFFFFFFfFFFRRFFFRRFFfK',
        35: '............................KKKKKKKfFFFFFFFFfFFFRRFFFFFFFfK',
        36: '..........................KKfWWWWWWFFFFFFFFfFFFFFFFrrrrrrFfK',
        37: '........................KKfWFFFFFFFFFFFFFFFfFFFFFFrWrrWrrrfK',
        38: '.....................KKKfWFfFFFFFFFFfFFFFFFfFFFFFFrrrrrrrrfK',
        39: '..................KKKfWWFFFfFFFFFFFFfFFFFFFfFFFFFrrrrrrrrWrK',
        40: '................KKfWWFFFFFFfttttFFFFfFFFFFFffFFFFrrrrrrrrrrK',
        41: '...............KfWfFFFFFFFFfttttFFFFfFFFFFFffFFFFrrrrrrrrrrK',
        42: '.............KKfFFfFFFFFFFFfFFFFFFFFfFFFFFFFffFFFrrrrrrrrWrK',
        43: '..........KKKfWFFFfFFFFFFFFfFFFFFFFFfFFFFFFFfffFFFrrrrrrrrK',
        44: '.........KfWWFFFFFfFFFFFFFFfFFFFFFFFfFFFFFFFFfffffrWrrrrrrK',
        45: '........KfFFFFttttfFFFFFFFFfFFFFFFFFfFFFFFFFFFfffffrrrWrrK',
        46: '.......KfFFFFFttttfFFFFFFFFfFFFFFFFFfFFFFFFFFFFFffffffKKK',
        47: '.......KfFFFFFFFFFfFFFFFFFFfFFFFFFFFfFFFFFFFFFFFFFFFfK',
        48: '......KfFFFFFFFFFFfFFFFFFFFfFFFFFFFFfFFFFFFFFFFFFFFfK',
        49: '......KfFFFFFFFFFFfFFFFFFFFfFFFFFFFFfFFFFFFFFFFFFFfK',
        50: '......KfFFFFFFFFFFfFFFFFFFFfFFFFttttfFFFFFFFFFFFffK',
        51: '......KfFFFFFFFFFFfFFFttttFfFFFFttttfFFfffffffffKK',
        52: '.......KfFFFFFFFFFfFFFttttFfFFFFFFFFfFfKKKKKKKKK',
        53: '.......KfFFFFFFFFFfFFFFFFFFfFFFFFFFFffK',
        54: '........KfFFFFFFFFfFFFFFFFffFFFFFFffKK',
        55: '.........KfffFFffffffFFfffKKffffffKK',
    },
};
characterArt.rotmaggot = makePixelArt('rotmaggot');

// --- Zumbi derretido (Rottenness) ---
// O Zumbi de sempre com a pele escorrendo: crânio aparecendo, olho caído, braços pingando e pés virando poça.
pixelCharacters.rotzombie = {
    size: 64,
    legStart: 46,
    palette: {
        K: OUTLINE, G: '#8fb45c', g: '#5d7c3c', L: '#c9ea8c', E: '#ff3b3b', e: '#ffb0a0', T: '#4a3a5a', t: '#33283f', P: '#3a3328', p: '#26211a', M: '#8a93a6', m: '#565d6e', H: '#2a2a22', W: '#e8e0c8', w: '#b0a47c', B: '#7a1f2a', S: '#9ad63a',
    },
    idle: [
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '................................KK',
        '..............................KKGGK..KK',
        '.............................KggLLMKKMMK..KK',
        '.............................KgggMMEMMLGKKGGK',
        '.............................KgggmmmmmmGGGGGGK',
        '.............................KgmgGGGGGGGgGGGGK',
        '.............................KmmgGGGGGGggggGGK',
        '.............................KmggGGGGGGggggHGKK',
        '............................KmgggGGWWWWgEEEEGGGK',
        '...........................KmmgggGWHHHWWEeEEGGLGK',
        '...........................KmKgggGWHHHWWEEEEGGLGK',
        '............................KKgggGwwHWWWGBGGGGLGGK',
        '.............................KgggGwwWWWWWBWHGGGGGK',
        '.............................KgggGwHWHWWHHHHGGGGK',
        '.............................KgggGGWWWWGGGGGGGGGK',
        '.............................KgggGGGGGGGGGGGGGGGK',
        '.............................KgggGGGGGGGGGGgGGGKKKKKK',
        '............................KGGggGGGGGGGGGGGgGGGgggggK',
        '............................KGGggGGgGGGGgGGGgGGGggggggK',
        '............................KLGGGGGGGGGGGLGGgGGGggggggK',
        '...........................KGLGGGGGLLggGGGGggLggTggggKKK',
        '...........................KGGgGGGGGGTTgGGLTggGTTTLGLLGLK',
        '...........................KGgTgGGGGgTTgGGGTTTgTTGGGGGGGLK',
        '..........................KGGTTgGGGGTTTgGGgTTTTTTGGGGGGGGK',
        '..........................KGLTTgGGGGTTTgLGTTTgGGGGGGGgGGGK',
        '..........................KGGTTgGGGGTTTTgLTTTKgGGgGKKKgGK',
        '.........................KgLgTTTgLGLTTTTgGTTKKgLggGK.KgGK',
        '.........................KgGTTTTgGGGTTTTggTTKKggKgGK.KgGK',
        '.........................KtgTTTTgGGgTTTTTTTTK.KKKgGGKKgGK',
        '........................KttTTTTTgGGTTTTTTTTK....KgLgKKgGK',
        '........................KttTTTTTgGLTTTTTTTTK....KggK.KgGK',
        '........................KttTTGGTgGGTTTTTTTTK.....KK..KgGGK',
        '.......................KttTTTGGTTggTTTTTTTK..........KgLgK',
        '.......................KttTTTGGTTTTTTTTTTTK..........KggK',
        '......................KgGGGGGGGGGGGGGGGGGGK...........KK',
        '......................KgGGGGGgGGGggGGGGGgGK',
        '......................KgGGGGgTgGgTTgGGGgTgK',
        '......................KgGGGLppgGpppgGGGpppK',
        '......................KpgGGGpppgpppgGGLpppK',
        '.......................KpgGgPPPKKppgGGGPKK',
        '.......................KpgLPPPPKKppPgGgPK',
        '.......................KpgGPPPPKKppPgGPPK',
        '.......................KpggPPPPKKppPgLPPK',
        '.......................KppPPPPPKKppPgGPPK',
        '.......................KppPPPPPKKppPPgPPK',
        '.......................KppPPGPPKKppPPPPPK',
        '.......................KppPPPGPKKppPPPPPK',
        '.......................KppPPPPPKKppPPPPPK',
        '.......................KggGGPPPKKppggGGGK',
        '......................KggGGGGPPKKpggGGGGGK',
        '.....................KggGGLLGGGGKggGGLLGGGK',
        '.....................KggGGGGGGGGKggGGGGGGGK',
        '....................KggGLGGGGGGGKgGLGGGGGGGK',
        '...................KggGSGGGGLLGGKGSGGGGLLGGGK',
        '..................KggGGGGGGSGGGGKGGGGGSGGGGGGK',
        '...................KggggggggggggKgggggggggggK',
        '....................KKKKKKKKKKKK.KKKKKKKKKKK',
    ],
    attack: {
        18: '............................KKgggGwwHWWWHBHWGGLGGK',
        19: '.............................KgggGwwWWWWHBHHGGGGGK......KKKKK',
        20: '.............................KgggGwHWHWWHHHHGGGGK..KKKKKgggggK',
        21: '.............................KgggGGWWWWHWHWHGGGGKKKttttgggggggK',
        22: '.............................KgggGGGGGGGGGGGGGGGtttttttgggggggK',
        23: '.............................KgggGGGGGGGGGGGGGGtttttttttgggggKKK',
        24: '............................KGGggGGGGGGGGGGGGGGGtttttTTTTTLLGGGG',
        25: '............................KGGggGGgGGGGgGGGGGGGTTTTTTTTTGGGGGGG',
        26: '............................KLGGGGGGGGGGGLGGgGGGTTTTTTTTTGGGGGGG',
        27: '...........................KGLGGGGGLLggGGGGgTgLgTTTTTTTTTTGGGGGG',
        28: '...........................KGGgGGGGGGTTgGGLTTgGTTTTTTTgLLGTgGGGK',
        29: '...........................KGgTgGGGGgTTgGGGTTTgTgGGGKKKgGKKKgGK',
        30: '..........................KGGTTgGGGGTTTgGGgTTKKKKgGK..KgGK.KgGK',
        31: '..........................KGLTTgGGGGTTTgLGTTTK..KgGK..KgGK.KgGGK',
        32: '..........................KGGTTgGGGGTTTTgLTTTK..KgGGK.KgGK.KgLgK',
        33: '.........................KgLgTTTgLGLTTTTgGTTK...KgLgK.KgGK.KggK',
        34: '.........................KgGTTTTgGGGTTTTggTTK...KggK..KgGK..KK',
        35: '.........................KtgTTTTgGGgTTTTTTTTK....KK...KgGGK',
        36: '........................KttTTTTTgGGTTTTTTTTK..........KgLgK',
        37: '........................KttTTTTTgGLTTTTTTTTK..........KggK',
        38: '........................KttTTGGTgGGTTTTTTTTK...........KK',
        39: '.......................KttTTTGGTTggTTTTTTTK',
        40: '.......................KttTTTGGTTTTTTTTTTTK',
        41: '......................KgGGGGGGGGGGGGGGGGGGK',
    },
};
characterArt.rotzombie = makePixelArt('rotzombie');

// --- Rei Podre (Rottenness) ---
// Chefe: um monte de carne podre saindo da poça, com a boca na barriga e uma coroa de ossos.
pixelCharacters.rotking = {
    size: 64,
    legStart: 62,
    palette: {
        K: OUTLINE, G: '#8aa04a', g: '#5c7030', L: '#b6cc6a', D: '#333f1c', P: '#8a4a7a', E: '#ffe34a', R: '#c83a3a', r: '#6a1420', W: '#efe6c4', w: '#b8aa80', T: '#b6ff2a', t: '#6ab81a',
    },
    idle: [
        '',
        '',
        '',
        '',
        '.................................K....K',
        '.................................K....K',
        '............................K...KWK..KWK...K',
        '............................K...KWK..KWK...K',
        '...........................KWK..KWWK.KWWK.KWK',
        '...........................KWWK.KWWK.KWWK.KWWK',
        '...........................KWWK.KWWKKKWWK.KWWK',
        '..........................KWWWKKWWWWKWWWWKWWWK',
        '..........................KKKKKKKKKKKKKKKKKKKKK',
        '..........................KwwwwRRwwwwRRwwwwRRwK',
        '..........................KwwwwRRwwwwRRwwwwRRwK',
        '..........................KKKKKKKKKKKKKKKKKKKKK',
        '.........................KgggggGGGGGGGGGGGGGGGK',
        '.........................KgggggGGGGGGGGGGGGGGGK',
        '.........................KgggggGGGGKEEKGGKEEKGK',
        '........................KKgggggGGGKEEEEKKEEEEKK',
        '......................KKgKgggggGGGKEEEEKKEEEEKK',
        '.....................KgLGKgggggGGGGKEEKGGKEEKGK',
        '...................KKgGGGKgggggGGGGGGGGGGGGGGGK',
        '..................KgLGGGGKgggggGGGGGGGGGGGGGGGK',
        '.................KgGGGGGGgKggggGGGGGGGGGGGGGGKLK',
        '................KgGGGGGGGgKKgggGGGGrrrrrrrrrrKGLK',
        '...............KgGGGDDDDGggKKggGGGGGtGGGTGGKKGGGLK',
        '...........KKKKKKGgDTTttDgggKKgGGGGGtGGGTGKKGGGGGLK',
        '..........KKGGGGKKgDTTTtDgggggKKKGGGtGGKTKGGGGGKKKKKK',
        '.........KKGGGGGGKKDttttDGGGGGGGKKKKKKKKTGGGGGKKGGGGKK',
        '.........KGGGGGGGGKDttttDGGGGGGGGGGGGGGGTGGGGKKGGGGGGKK',
        '........KGGGGGGGGGKgDDDDGGGGGGGGGGGGGGGGGGGGGKGGGGGGGGK',
        '........KGGGGGGGGGKgggggGGGGGGGGGGGGGGGGGGGGGKGGGGGGGGGK',
        '.......KGGGGGGGGGGKggggGGGGGGGGGGGGGGGGGGGGGGKGGGGGGGGGK',
        '.......KGGGGGGGGGKKgggGGGGGGGGGGGGGGGGGGGGGGDKGGGGGGGGGGK',
        '......KGGGGGGGGGGKGGGGGGGGGGGGGGGGGGGGGGGGGGDKKGGGGGGGGGK',
        '.....KKGGGGGGGGGKGGGGGGGGGGGGKKKKKKKKKKGGGGGDtKGGGGGGGGGGK',
        '.....KGGGGGGGGGGKGGGGGGGGKKKKWWWKWWWKWWWKKKGDttKGGGGGGGGGK',
        '....KGGGGGGGGGGKGGGGGGGKKWWWrWWWrWWWrWWWrWWWKDtKGGGGGGGGGGK',
        '....KGGGGGGGGGGKGGGGGGKKrWWWrrWrrrWrrrWrrWWWKKDDKGGGGGGGGGK',
        '...KGGGGGGGGGGKGGGGGGWWWrrWrrrrrrrWrrrrrrrWrrWWWKGGGGGGGGGGK',
        '..KKGGGGGGGGGKKGGGGGKWWWrrWrrrrrrrrrrrrrrrWrrWWWGKGGGGGGGGGKK',
        '.KKGGGGGGGGGGKgGGGGKrrWrrrrrrrrrrrrrrrrrrrrrrrWrKKGGGGGGGGGGKK',
        '.KGGGGGGGGGGKDggGGGKrrrrrrrrrrrrrrrrrrrrrrrrrrrrKGKGGGGGGGGGGK',
        'KGGGGGGGGGGGKtDggGGKrrrrrrrrrrRRRRRRRRrrrrrrrrrrKGKGGGGGGGGGGGK',
        'KGGGGGGGGGGKTttDgGGKrrrrwrrRRRRRRRRRRRRRRrrrrrrrwGGKGGGGGGGGGGK',
        'KGGggggggGGKTttDggGGKrrwwwRRwRRRRRRRRRRRRRrrwrrwwwDKGGggggggGGK',
        'KGggggggggGKtttDggGGGKrwwwRRwRRRRRRRwRRRRRrrwrKwwwtKGggggggggGK',
        '.KggggggggKttttDggGGGGKKrrrwwwRRwRRRwRRRwrrwwwggDtTTKggggggggK',
        '.KKggggggKKtttDgggGGGGGKKKKwwwRwwwRwwwrwwwKwwwggDtTTKKggggggKK',
        '..KKKGGKKKDDDDggggGGGGGGGKKKKKKwwwKwwwKwwwKGGgggDtTTtKKKGGKKK',
        '...KTKKGtgggggggggGGGGGGGGGGGKKKKKKKKKKGGGGGGgggDttttttTKKKtK',
        '...KTKgGtggggggDDDDGGGGGGGGGGGGGGGGGGGGGGGGGGggggDttttDTGKKtK',
        '...KTKKgGgggggDtTttDGGGGGGGGGGGGGGGGGGGGGGGGGgggggDDDDgTGK.K',
        '...KTKKgGGggggDTTttDGGGGGGGGGGGGGGGGGGGGGGGGGggggggggggTGK',
        '....KKKgGGGgggDttttDGGGGGGGGGGGGGGGGGGGGGGGGGGggggggggGGGKK',
        '....KgLGGGGGGGDttttDGGGGGGGGGGGGGGGGGGGGGGGGGGGggggggGGGGLLK',
        '...KgGGGGGGGGGGDDDDGGGGGGGGGGGGGGGGGGGGGGGGGGGGGggggGGGGGGGLK',
        '...KgGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGgK',
        '....KgggGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGgggK',
        '.....KKKtttgGGtttGGGtttGGGtttGGGtttGGGtttGGGtttGGGtttgggtttK',
        '.......KtttKggtttgggtttGGGtttGGGtttGGGtttGGGtttgggtttKKKtttK',
        '........KKK.KKtttKKKggggggtttgggggggggtttgggKKKKKKtttK..KKK',
        '..............KKK...KKKKKKKKKKKKKKKKKKKKKKKK......KKK',
    ],
    attack: {
        4: '....................................K....K',
        5: '....................................K....K',
        6: '...............................K...KWK..KWK...K',
        7: '...............................K...KWK..KWK...K',
        8: '..............................KWK..KWWK.KWWK.KWK',
        9: '..............................KWWK.KWWK.KWWK.KWWK',
        10: '..............................KWWK.KWWKKKWWK.KWWK',
        11: '.............................KWWWKKWWWWKWWWWKWWWK',
        12: '....KK.......................KKKKKKKKKKKKKKKKKKKKK',
        13: '.KKKGGKKK....................KwwwwRRwwwwRRwwwwRRwK',
        14: 'KKGGGGGGKK...................KwwwwRRwwwwRRwwwwRRwK........KK',
        15: 'KGGGGGGGGK...................KKKKKKKKKKKKKKKKKKKKK.....KKKGGKKK',
        16: 'GGGGGGGGGGK.................KgggggGGGGGGGGGGGGGGGK....KKGGGGGGKK',
        17: 'GGGGGGGGGGK.................KgggggGGGGGGGGGGGGGGGK....KGGGGGGGGK',
        18: 'GGggggggGGKK.............KKKKgggggGGGGKRRKGGKRRKGK...KGGGGGGGGGG',
        19: 'GggggggggGGK............KgLLKgggggGGGKRRRRKKRRRRKK...KGGGGGGGGGG',
        20: 'KggggggggGGGK.........KKgGGGKgggggGGGKRRRRKKRRRRKK..KKGGggggggGG',
        21: 'KKggggggGGGGK........KgLGGGGKgggggGGGGKRRKGGKRRKGK..KGGggggggggG',
        22: '.KKGGGGGGGGGGK.....KKgGGGGGGKgggggGGGGGGGGGGGGGGGK.KGGGggggggggK',
        23: '..KTGGGtGGGGGGK...KgLGGGGGGGKgggggGGGGGGGGGGGGGGGKKGGGGGggggggKK',
        24: '..KTGGGtGGGGGGK..KgGGGGGGGGGgKggggGGGGGGGGGGGGGGK.KGGGGGGGGGGKK',
        25: '..KTKGGGGGGGGGGKKgGGGGGGGGGGgKKgggGGGGrrrrrrrrrrKKGGGGGGGTGGKtK',
        26: '..KTKGGGGGGGGGGKKGGGDDDDGGGGggKKggGGGGGtGGGTGGKKKGGGGGGGGTGGKtK',
        27: '...K.KGGGGGGGGGGKGgDTTttDGGGgggKKgGGGGGtGGGTGKKKKGGGGGGGGTGK.K',
        28: '......KGGGGGGGGGGKgDTTTtDGGGgggggKKKGGGtGGKTKGGKGGGGGGGGGTK',
        29: '......KGGGGGGGGGGKKDttttDGGGGGGGGGGKKKKKKKKTGGKGGGGGGGGGGGK',
        30: '.......KGGGGGGGGGGKDttttDGGGGGGGGGGGGGGGGGGTGKKGGGGGGGGGGK',
        31: '.......KKGGGGGGGGGKgDDDDGGGGGGGGGGGGGGGGGGGGGKGGGGGGGGGGK',
        32: '........KGGGGGGGGGKgggggGGGGGGGGGGGGGGGGGGGGGKGGGGGGGGGKK',
        33: '.........KGGGGGGGGKggggGGGGGKKKKKKKKKKKKGGGGGKGGGGGGGGGK',
        34: '.........KKGGGGGGKKgggGGGGKKKWWWrWWWrWWWKKGGDKGGGGGGGGK',
        35: '..........KKGGGGKKGGGGGGKWWWrWWWrWWWrWWWrWWWDKKGGGGGGKK',
        36: '...........KKKKKKGGGGGGKKWWWrrWrrrWrrrWrrWWWKtKKGGGGKK',
        37: '..........KgGGGGGGGGGGKrrrWrrrrrrrWrrrrrrrWrrKtKKKKKKLK',
        38: '..........KgGGGGGGGGGWWWrrWrrrrrrrrrrrrrrrWrrWWWttDGGGK',
        39: '.........KgGGGGGGGGGKWWWrrrrrrrrrrrrrrrrrrrrrWWWDDGGGGK',
        40: '.........KgGGGGGGGGGKrWrrrrrrrrrrrrrrrrrrrrrrrWKGGGGGGLK',
        41: '.........KgGGGGGGGGKrrrrrrrrrrrrrrrrrrrrrrrrrrrrKGGGGGGK',
        42: '........KgGggggGGGGKrrrrrrrrrrrrrrrrrrrrrrrrrrrrKGGGGGGK',
        43: '........KgDDDDggGGGKrrrrrrrrrrrrrrrrrrrrrrrrrrrrKGGGGGGLK',
        44: '.......KgDttttDggGGKrrrrrrrrrrrrrrrrrrrrrrrrrrrrKGGGGGGGK',
        45: '.......KDtTTTttDgGGKrrrrrrrrrRRRRRRRRRRrrrrrrrrrKGGGGGGGK',
        46: '......KgDtTTTttDggGKrrrrrrrRRRRRRRRRRRRRRrrrrrrrKgDDDDGGLK',
        47: '......KgDttTtttDggGGKrrrwrRRRRRRRRRRRRRRRRrrrrrKwDttttDGGK',
        48: '......KgDttttttDggGGKrrwwwRRRRRRRRRRRRRRRRrrrrrwwwTTTttDGK',
        49: '.....KgGgDttttDgggGGGKrwwwRRwRRRRRRRRRRRRRrrwrKwwwTTTttDGLK',
        50: '.....KgGggDDDDggggGGGGKrrrRRwRRRRRRRRRRRRRrrwKggDtTTtttDGGK',
        51: '.....KgGggggggggggGGGGGKKrrwwwRRwRRRwRRRwrrwwwggDttttttDGgK',
        52: '.....KgGGggggggDDDDGGGGGKKKwwwRwwwRRwRRwwwKwwwgggDttttDGGK',
        53: '......KgGgggggDtTttDGGGGGGKKKKrwwwrwwwKwwwGGGgggggDDDDgGGK',
        54: '......KgGGggggDTTttDGGGGGGGGKKKKKKKwwwKKGGGGGggggggggggGGK',
        55: '.....KKgGGGgggDttttDGGGGGGGGGGGGGGGGGGGGGGGGGGggggggggGGGKK',
    },
};
characterArt.rotking = makePixelArt('rotking');

// =====================================================================
// O mundo
// =====================================================================
DISTRICT_WORLDS.rot = {
    name: 'ROTTENNESS', styles: ['rot'], boss: 'rotking',
    enemies: { rotzombie: 0.6, rotmaggot: 0.4 }, // só coisa podre
    corridor: { floor: '#2a1c22', grate: 'rgba(0, 0, 0, 0.3)', stripe: 'rgba(150, 220, 60, 0.12)', rail: '#b8aa80', railGlow: 'rgba(150, 220, 60, 0.15)', light: '170, 255, 80' },
};
DISTRICT_WORLD_POOL.push('rot'); // 5 mundos: cada run sorteia 3 deles
WORLD_CARDS.rot = { icon: '☣️', color: '#b6ff2a' };
ELITE_BY_STYLE.rot = 'abomination'; // a Abominação (zumbi gigante): o vômito dela aqui vira piscina de podridão
CHIP_VALUE.rotmaggot = 2;
ROOM_PIECES.rot = ['rotstump', 'fungus', 'ribcage', 'fungus'];

// --- Peças: tronco oco, cogumelos que brilham e costelas de um bicho enorme ---
Object.assign(OBSTACLE_TYPES, {
    rotstump: { r: 19 },
    fungus: { r: 13 },
    ribcage: { r: 22 },
});
const rotDrawObstacleBase = drawObstacle;
drawObstacle = function (o) {
    if (o.kind === 'rotstump') return drawRotStump(o);
    if (o.kind === 'fungus') return drawFungus(o);
    if (o.kind === 'ribcage') return drawRibcage(o);
    return rotDrawObstacleBase(o);
};

function drawRotStump(o) {
    shadow(o.x, o.y + 4, 25, 8);
    ctx.save();
    ctx.fillStyle = '#1c130e';
    ctx.beginPath();
    ctx.moveTo(o.x - 26, o.y + 5); ctx.lineTo(o.x - 17, o.y - 8); ctx.lineTo(o.x - 18, o.y - 40); ctx.lineTo(o.x - 9, o.y - 33); ctx.lineTo(o.x - 2, o.y - 46);
    ctx.lineTo(o.x + 7, o.y - 34); ctx.lineTo(o.x + 17, o.y - 41); ctx.lineTo(o.x + 17, o.y - 8); ctx.lineTo(o.x + 27, o.y + 5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#5a4232';
    ctx.beginPath();
    ctx.moveTo(o.x - 21, o.y + 2); ctx.lineTo(o.x - 14, o.y - 9); ctx.lineTo(o.x - 15, o.y - 34); ctx.lineTo(o.x - 8, o.y - 28); ctx.lineTo(o.x - 2, o.y - 40);
    ctx.lineTo(o.x + 6, o.y - 29); ctx.lineTo(o.x + 14, o.y - 35); ctx.lineTo(o.x + 14, o.y - 9); ctx.lineTo(o.x + 21, o.y + 2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#7a5c44';
    ctx.fillRect(o.x - 13, o.y - 28, 4, 24);
    ctx.fillStyle = '#140c0a'; // oco, com podridão escorrendo
    ctx.beginPath(); ctx.ellipse(o.x + 3, o.y - 17, 7, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#7ab82a';
    ctx.fillRect(o.x - 2, o.y - 12, 10, 4); ctx.fillRect(o.x, o.y - 8, 3, 9); ctx.fillRect(o.x + 5, o.y - 8, 2, 5);
    ctx.fillStyle = '#c86aa8'; // orelhas-de-pau
    ctx.fillRect(o.x - 21, o.y - 24, 8, 3); ctx.fillRect(o.x - 20, o.y - 16, 7, 3); ctx.fillRect(o.x + 13, o.y - 26, 8, 3);
    ctx.restore();
}

function drawFungus(o) {
    shadow(o.x, o.y + 2, 16, 6);
    const pulse = 0.5 + 0.5 * Math.sin((district ? district.steps : 0) * 0.05 + o.x);
    ctx.save();
    const glow = ctx.createRadialGradient(o.x, o.y - 20, 2, o.x, o.y - 20, 36);
    glow.addColorStop(0, `rgba(230, 110, 200, ${0.2 + 0.15 * pulse})`);
    glow.addColorStop(1, 'rgba(230, 110, 200, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(o.x - 36, o.y - 56, 72, 72);
    const cap = (dx, h, w) => {
        ctx.fillStyle = '#b8a888';
        ctx.fillRect(o.x + dx - 2.5, o.y - h, 5, h + 1);
        ctx.fillStyle = '#4a1e40';
        ctx.beginPath(); ctx.ellipse(o.x + dx, o.y - h, w + 1.5, w * 0.75 + 1.5, 0, Math.PI, 0); ctx.fill();
        ctx.fillStyle = '#b04a94';
        ctx.beginPath(); ctx.ellipse(o.x + dx, o.y - h, w, w * 0.75, 0, Math.PI, 0); ctx.fill();
        ctx.fillStyle = '#ffc8ec';
        ctx.fillRect(o.x + dx - w * 0.5, o.y - h - w * 0.4, 3, 2); ctx.fillRect(o.x + dx + w * 0.2, o.y - h - w * 0.5, 2, 2);
    };
    cap(-10, 14, 8); cap(9, 18, 9); cap(0, 30, 13);
    ctx.restore();
}

function drawRibcage(o) {
    shadow(o.x, o.y + 4, 30, 9);
    ctx.save();
    ctx.lineCap = 'round';
    for (const [color, width] of [['#1c1610', 8], ['#cfc09a', 5]]) {
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        for (let k = -1; k <= 1; k++) {
            const x = o.x + k * 15, h = 40 - Math.abs(k) * 8;
            ctx.beginPath(); ctx.moveTo(x - 7, o.y + 2); ctx.quadraticCurveTo(x - 14, o.y - h, x + 5, o.y - h); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(x + 10, o.y + 3); ctx.quadraticCurveTo(x + 17, o.y - h * 0.7, x + 5, o.y - h); ctx.stroke();
        }
        ctx.beginPath(); ctx.moveTo(o.x - 16, o.y - 31); ctx.lineTo(o.x + 5, o.y - 40); ctx.lineTo(o.x + 24, o.y - 31); ctx.stroke();
    }
    ctx.fillStyle = '#7a9a3a'; // limo
    ctx.fillRect(o.x - 10, o.y - 35, 9, 3); ctx.fillRect(o.x + 12, o.y - 36, 8, 3); ctx.fillRect(o.x - 22, o.y - 4, 5, 4);
    ctx.restore();
}

// --- Piso: terra roxa e podre (o verde das piscinas precisa saltar aos olhos), veias, mofo, ossos e raízes ---
function renderRotFloor(g) {
    const r = seeded(113);
    const w = arena.right - arena.left, h = arena.bottom - arena.top, pad = 22;
    g.fillStyle = '#080608';
    g.fillRect(0, 0, g.canvas.width, g.canvas.height);
    g.fillStyle = '#33222b';
    g.fillRect(arena.left - pad, arena.top - pad, w + pad * 2, h + pad * 2);
    g.save();
    g.beginPath(); g.rect(arena.left - pad, arena.top - pad, w + pad * 2, h + pad * 2); g.clip();
    for (let i = 0; i < 46; i++) {
        const x = arena.left + r() * w, y = arena.top + r() * h, rx = 22 + r() * 56;
        g.fillStyle = r() < 0.6 ? 'rgba(16, 8, 14, 0.28)' : 'rgba(112, 70, 84, 0.16)';
        g.beginPath(); g.ellipse(x, y, rx, rx * 0.45, (r() - 0.5) * 0.6, 0, Math.PI * 2); g.fill();
    }
    // veias
    for (let i = 0; i < 11; i++) {
        let x = arena.left + r() * w, y = arena.top + r() * h, a = r() * 6.3;
        g.strokeStyle = `rgba(150, 60, 96, ${0.22 + r() * 0.2})`;
        g.lineWidth = 1.5 + r() * 2;
        g.beginPath(); g.moveTo(x, y);
        for (let k = 0; k < 9; k++) { a += (r() - 0.5) * 1.1; x += Math.cos(a) * 22; y += Math.sin(a) * 13; g.lineTo(x, y); }
        g.stroke();
    }
    // mofo: montinhos de pontos claros
    for (let i = 0; i < 16; i++) {
        const x = arena.left + r() * w, y = arena.top + r() * h;
        for (let k = 0; k < 22; k++) {
            const a = r() * 6.3, d = r() * 26;
            g.fillStyle = `rgba(190, 180, 160, ${0.12 + r() * 0.2})`;
            g.fillRect(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.5, 2, 2);
        }
    }
    // ossinhos
    for (let i = 0; i < 9; i++) {
        const x = arena.left + r() * w, y = arena.top + r() * h, a = (r() - 0.5) * 2;
        g.strokeStyle = g.fillStyle = 'rgba(200, 186, 150, 0.5)';
        g.lineWidth = 2.5;
        const dx = Math.cos(a) * 8, dy = Math.sin(a) * 5;
        g.beginPath(); g.moveTo(x - dx, y - dy); g.lineTo(x + dx, y + dy); g.stroke();
        for (const s of [-1, 1]) { g.beginPath(); g.arc(x + s * dx, y + s * dy, 2.6, 0, Math.PI * 2); g.fill(); }
    }
    g.restore();
    // borda de raízes
    g.strokeStyle = '#1a1014';
    g.lineWidth = 11;
    g.strokeRect(arena.left - pad, arena.top - pad, w + pad * 2, h + pad * 2);
    const root = (x0, y0, x1, y1) => {
        const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 14), hor = y0 === y1;
        for (const [ph, color, lw] of [[0, '#6a4a44', 4], [2.4, '#4e3438', 3.5]]) {
            g.strokeStyle = color; g.lineWidth = lw;
            g.beginPath();
            for (let k = 0; k <= n; k++) { const s = k / n, o = Math.sin(k * 0.9 + ph) * 4; g.lineTo(x0 + (x1 - x0) * s + (hor ? 0 : o), y0 + (y1 - y0) * s + (hor ? o : 0)); }
            g.stroke();
        }
    };
    const L = arena.left - pad, R = arena.right + pad, T = arena.top - pad, B = arena.bottom + pad;
    root(L, T, R, T); root(L, B, R, B); root(L, T, L, B); root(R, T, R, B);
}

// Fundo entre as salas: um pântano escuro lá embaixo, com manchas de lodo, vapor e bolhas
const rotVoidBase = makeWorldVoid;
makeWorldVoid = function (worldId) {
    if (worldId !== 'rot') return rotVoidBase(worldId);
    const size = 512;
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d');
    const r = seeded(131);
    g.fillStyle = '#070a05';
    g.fillRect(0, 0, size, size);
    for (let i = 0; i < 16; i++) {
        const x = r() * size, y = r() * size, rx = 30 + r() * 70;
        g.fillStyle = `rgba(${50 + r() * 30}, ${80 + r() * 40}, 26, ${0.12 + r() * 0.14})`;
        // desenhada também nos vizinhos: a textura repete sem emenda
        for (const ox of [-size, 0, size]) for (const oy of [-size, 0, size]) { g.beginPath(); g.ellipse(x + ox, y + oy, rx, rx * 0.4, 0, 0, Math.PI * 2); g.fill(); }
    }
    g.fillStyle = 'rgba(170, 200, 120, 0.035)';
    for (let i = 0; i < 7; i++) g.fillRect(0, r() * (size - 40), size, 12 + r() * 24);
    for (let i = 0; i < 46; i++) { g.fillStyle = `rgba(170, 240, 80, ${r() * 0.35})`; g.fillRect(r() * size, r() * size, 2, 2); }
    return c;
};

// --- Ponte: a espinha de um bicho enorme, com as costelas servindo de degrau e couro podre por baixo (pontes.js) ---
BRIDGE_ART.rot = { render: renderBoneBridge, live: liveBoneBridge };

function renderBoneBridge(b) {
    const { g, rect, pt, L, W, rnd, H } = b;
    bridgeShadow(b, 0.45, 20);
    // couro podre esticado, com manchas e veias
    if (H) { g.fillStyle = '#1e1016'; rect(0, W - 6, L, 7); }
    g.fillStyle = '#4a2a38';
    rect(0, 6, L, W - 12);
    for (let i = 0; i < L / 9; i++) {
        g.fillStyle = rnd() < 0.6 ? 'rgba(20, 8, 14, 0.25)' : 'rgba(150, 80, 100, 0.18)';
        const p = pt(rnd() * L, 18 + rnd() * (W - 36));
        g.beginPath(); g.ellipse(p.x, p.y, 6 + rnd() * 10, 4 + rnd() * 7, 0, 0, Math.PI * 2); g.fill();
    }
    for (let i = 0; i < 4; i++) {
        const v0 = 22 + rnd() * (W - 44), ph = rnd() * 6;
        g.strokeStyle = 'rgba(170, 60, 96, 0.4)'; g.lineWidth = 2;
        bridgePath(g, b, 0, L, u => v0 + Math.sin(u * 0.05 + ph) * 7);
        g.stroke();
    }
    // costelas, do meio para os lados, curvadas
    const mid = W / 2;
    g.lineCap = 'round';
    for (let u = 18; u < L - 12; u += 25) {
        for (const s of [-1, 1]) {
            const a = pt(u, mid), m = pt(u + 10, mid + s * W * 0.3), z = pt(u - 3, mid + s * (W / 2 - 3));
            for (const [color, lw] of [['#1c1610', 10], ['#a89870', 7], ['#d8caa4', 3.5]]) {
                g.strokeStyle = color; g.lineWidth = lw;
                g.beginPath(); g.moveTo(a.x, a.y); g.quadraticCurveTo(m.x, m.y, z.x, z.y); g.stroke();
            }
        }
    }
    // espinha
    for (let u = 6; u < L - 4; u += 12.5) {
        const p = pt(u + 4, mid);
        g.fillStyle = '#1c1610'; g.beginPath(); g.ellipse(p.x, p.y, H ? 7.5 : 11.5, H ? 11.5 : 7.5, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#cfc09a'; g.beginPath(); g.ellipse(p.x, p.y, H ? 5.5 : 9.5, H ? 9.5 : 5.5, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#f0e6c8'; g.fillRect(p.x - 2, p.y - 3, 4, 3);
    }
    // limo e cogumelos nas beiras
    for (let i = 0; i < L / 26; i++) {
        const p = pt(14 + rnd() * (L - 28), rnd() < 0.5 ? 9 : W - 9);
        g.fillStyle = '#6a8a30'; g.beginPath(); g.ellipse(p.x, p.y, 5 + rnd() * 7, 4, 0, 0, Math.PI * 2); g.fill();
        if (rnd() < 0.5) continue;
        g.fillStyle = '#b8a888'; g.fillRect(p.x - 1, p.y - 8, 3, 8);
        g.fillStyle = '#b04a94'; g.beginPath(); g.ellipse(p.x + 0.5, p.y - 8, 6, 5, 0, Math.PI, 0); g.fill();
        g.fillStyle = '#ffc8ec'; g.fillRect(p.x - 2, p.y - 11, 2, 2);
    }
    // presas enormes nas quatro pontas, com uma bolsa de podridão acesa pendurada
    b.lamps = [];
    for (const u of [10, L - 10]) for (const [v, s] of [[6, -1], [W - 6, 1]]) {
        const p = pt(u, v), lean = H ? (u < L / 2 ? 8 : -8) : -s * 8; // curvadas para dentro da ponte
        for (const [color, lw] of [['#1c1610', 11], ['#cfc09a', 7.5]]) {
            g.strokeStyle = color; g.lineWidth = lw;
            g.beginPath(); g.moveTo(p.x, p.y); g.quadraticCurveTo(p.x - lean * 0.7, p.y - 22, p.x + lean * 0.5, p.y - 34); g.stroke();
        }
        g.strokeStyle = '#6a4a44'; g.lineWidth = 1.5;
        bridgeLine(g, { x: p.x + lean * 0.5, y: p.y - 34 }, { x: p.x + lean * 0.7, y: p.y - 24 });
        b.lamps.push({ x: p.x + lean * 0.7, y: p.y - 20 });
    }
    // gotas que escorrem da beira
    b.drips = [];
    for (let i = 0; i < L / 60; i++) b.drips.push({ p: pt(20 + rnd() * (L - 40), W - 1), ph: rnd() });
}

function liveBoneBridge(b, t) {
    for (const l of b.lamps) {
        const on = 0.7 + 0.3 * Math.sin(t * 0.06 + l.x * 0.1 + l.y);
        const glow = ctx.createRadialGradient(l.x, l.y, 1, l.x, l.y, 34);
        glow.addColorStop(0, `rgba(182, 255, 42, ${0.4 * on})`);
        glow.addColorStop(1, 'rgba(182, 255, 42, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(l.x - 34, l.y - 34, 68, 68);
        ctx.fillStyle = '#4e7a1a';
        ctx.beginPath(); ctx.ellipse(l.x, l.y, 5.5, 7, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `rgba(200, 255, 90, ${on})`;
        ctx.beginPath(); ctx.ellipse(l.x, l.y + 1, 3.5, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    }
    for (const d of b.drips) {
        const k = (t * 0.012 + d.ph) % 1;
        ctx.fillStyle = `rgba(150, 220, 50, ${0.9 * (1 - k)})`;
        ctx.fillRect(d.p.x - 1, d.p.y + k * k * 34, 3, 5);
    }
}

// =====================================================================
// Piscinas de podridão
// =====================================================================
// Espalhadas pelas salas de luta, sem nunca tampar as bocas das pontes, o caminho delas até o meio nem o próprio meio.
// Dentro, o jogador perde vida aos poucos; mais de 4 s seguidos, morre (nem escudo nem armadura seguram, só o
// Desfibrilador). O contador aparece em cima da cabeça e desce rápido do lado de fora. Dash e pulo passam por cima.
// Quem é podre (os inimigos) não sente nada.
const ROT_DEATH_TIME = 240;      // 4 s
const ROT_TICK = 30;             // a cada 0,5 s...
const ROT_TICK_DAMAGE = 0.03;    // ...3% da vida máxima
const ROT_RECOVER = 4;           // fora dela, o contador desce 4x mais rápido do que sobe
const ROT_TEMP_MAX = 8;          // piscinas passageiras (vômito e Zumbi derretido) ao mesmo tempo
const ROT_WALL_GAP = 34;         // distância das passageiras até a parede
const ROT_TIDE_WARN = 70, ROT_TIDE_GROW = 30, ROT_TIDE_HOLD = 260, ROT_TIDE_SCALE = 1.4;

const rotStartFloorBase = startFloor;
startFloor = function (n) {
    rotStartFloorBase(n);
    const d = district;
    d.rotPools = d.world === 'rot' ? d.rooms.filter(r => r.type !== 'start').flatMap(makeRotPools) : [];
    d.rotGlobs = [];
    d.rotTide = null;
    for (const f of fighters) f.rotTime = 0;
};

// O ponto fica dentro da piscina ou a menos de "gap" dela?
const nearRot = (p, x, y, gap) => ((x - p.x) / (p.rx + gap)) ** 2 + ((y - p.y) / (p.ry + gap)) ** 2 <= 1;

function makeRotPools(room) {
    const pools = [];
    const want = room.w < 800 ? 4 : room.w < 1000 ? 5 : 6;
    const keep = [{ x: room.cx, y: room.cy, gap: 80 }]; // o que fica seco
    for (const c of room.links) {
        const m = corridorMouth(c, room);
        for (let k = 0; k <= 12; k++) keep.push({ x: m.x + (room.cx - m.x) * k / 12, y: m.y + (room.cy - m.y) * k / 12, gap: k < 3 ? 70 : 42 });
    }
    for (const o of obstacles) {
        const c = isRound(o) ? o : obstacleCenter(o);
        if (c.x > room.x0 && c.x < room.x1 && c.y > room.y0 && c.y < room.y1) keep.push({ x: c.x, y: c.y, gap: (o.r || 30) + 8 });
    }
    for (let tries = 0; tries < 400 && pools.length < want; tries++) {
        const rx = (tries < 200 ? 70 : 52) + Math.random() * 45, ry = rx * (0.48 + Math.random() * 0.1);
        const p = {
            x: room.x0 + rx + 10 + Math.random() * (room.w - rx * 2 - 20), y: room.y0 + ry + 10 + Math.random() * (room.h - ry * 2 - 20),
            rx, ry, seed: Math.floor(Math.random() * 1e6), room,
        };
        if (keep.some(k => nearRot(p, k.x, k.y, k.gap))) continue;
        if (pools.some(q => ((p.x - q.x) / (p.rx + q.rx + 30)) ** 2 + ((p.y - q.y) / (p.ry + q.ry + 30)) ** 2 < 1)) continue;
        pools.push(p);
    }
    return pools;
}

// Piscina passageira (vômito da Abominação e do Rei Podre, e o que sobra do Zumbi derretido)
function addRotPool(x, y, rx, life, dry = ROT_WALL_GAP) { // dry: faixa seca junto da parede, para ninguém ficar preso no canto
    const d = district;
    if (!d || !d.rotPools) return;
    const temp = d.rotPools.filter(p => p.life > 20);
    if (temp.length >= ROT_TEMP_MAX) temp[0].life = 20; // a mais velha seca
    const ry = rx * 0.5;
    d.rotPools.push({
        x: Math.max(arena.left + rx + dry, Math.min(arena.right - rx - dry, x)), y: Math.max(arena.top + ry + dry, Math.min(arena.bottom - ry - dry, y)),
        rx, ry, seed: Math.floor(Math.random() * 1e6), life, age: 0, room: d.current,
    });
}

// Tamanho da piscina agora: as passageiras nascem e secam; na maré do Rei Podre, as da sala incham
function rotScale(p) {
    if (p.life) return Math.min(1, p.age / 14, p.life / 30);
    const tide = district.rotTide;
    if (!tide || p.room !== district.current) return 1;
    const t = tide.t - ROT_TIDE_WARN;
    const k = Math.max(0, Math.min(1, t / ROT_TIDE_GROW, (ROT_TIDE_GROW * 2 + ROT_TIDE_HOLD - t) / ROT_TIDE_GROW));
    return 1 + (ROT_TIDE_SCALE - 1) * k;
}

function inRot(f) {
    return district.rotPools.some(p => {
        const s = rotScale(p) * 0.95; // a beirada não conta
        return s > 0.1 && ((f.x - p.x) / (p.rx * s)) ** 2 + ((f.y - p.y) / (p.ry * s)) ** 2 <= 1;
    });
}

function updateRot() {
    const d = district;
    if (!d.rotPools) return;
    for (const p of d.rotPools) if (p.life) { p.life--; p.age++; }
    d.rotPools = d.rotPools.filter(p => p.life === undefined || p.life > 0);
    if (d.rotTide && ++d.rotTide.t > ROT_TIDE_WARN + ROT_TIDE_GROW * 2 + ROT_TIDE_HOLD) d.rotTide = null;
    updateRotGlobs();
    for (const f of fighters) {
        if (f.isMob) continue;
        if (!alive(f) || !d.rotPools.length) { f.rotTime = 0; continue; }
        if (f.dash || f.z > 6 || f.isInsideOpponent) continue; // passando por cima: não conta nem desconta
        if (!inRot(f)) { f.rotTime = Math.max(0, (f.rotTime || 0) - ROT_RECOVER); continue; }
        if (!d.rotTold) {
            d.rotTold = true;
            floatingTexts.push(new FloatingText(f.x, f.y - f.height - 56, 'MAIS DE 4 s AQUI MATA!', '#b6ff2a'));
        }
        f.rotTime = (f.rotTime || 0) + 1;
        if (f.rotTime % 5 === 0) particles.push(new Particle(f.x + (Math.random() - 0.5) * 26, f.y - 2, Math.random() < 0.5 ? '#b6ff2a' : '#5a8a1a', 0, { x: (Math.random() - 0.5) * 1.6, y: -0.8 - Math.random() * 1.4 }));
        if (f.rotTime > ROT_DEATH_TIME) { rotDeath(f); continue; }
        if (f.rotTime % ROT_TICK === 0) {
            f.loseHealth(Math.round(f.maxHealth * ROT_TICK_DAMAGE), null);
            f.hitFlash = Math.max(f.hitFlash || 0, 6);
            sfx.play(f.rotTime > ROT_DEATH_TIME / 2 ? 'defense_break' : 'chomp');
        }
    }
}

// Passou do tempo: a podridão engole
function rotDeath(f) {
    f.rotTime = 0;
    f.districtShield = 0;
    floatingTexts.push(new FloatingText(f.x, f.y - f.height - 30, 'APODRECEU!', '#b6ff2a'));
    for (let i = 0; i < 26; i++) {
        const a = Math.random() * Math.PI * 2, s = 1 + Math.random() * 4;
        particles.push(new Particle(f.x, f.y - 14, i % 3 ? '#8ac82a' : '#3e5a14', 0, { x: Math.cos(a) * s, y: -Math.random() * 4 }));
    }
    f.lastAttacker = null; // ninguém leva o crédito
    f.loseHealth(f.maxHealth * 50, null); // passa por qualquer armadura; o Desfibrilador ainda levanta
}

// --- Cuspe: voa em arco até o ponto marcado, machuca quem estiver embaixo e deixa uma piscina passageira ---
const GLOB_FLIGHT = 48, GLOB_ARC = 110;
function spitRot(from, mouthZ, tx, ty, rx, life, damage, flight = GLOB_FLIGHT) {
    tx = Math.max(arena.left + 20, Math.min(arena.right - 20, tx));
    ty = Math.max(arena.top + 16, Math.min(arena.bottom - 16, ty));
    district.rotGlobs.push({ x0: from.x + from.facing * from.radius, y0: from.y, z0: mouthZ, tx, ty, rx, life, damage, source: from, t: 0, max: flight });
}

function updateRotGlobs() {
    const d = district;
    for (const b of d.rotGlobs) {
        if (++b.t < b.max) continue;
        if (d.phase === 'fight') {
            for (const p of fighters) {
                if (p.isMob || !alive(p) || ((p.x - b.tx) / (b.rx + p.radius)) ** 2 + ((p.y - b.ty) / (b.rx * 0.5 + p.radius)) ** 2 > 1) continue;
                p.takeDamage(b.damage, {}, alive(b.source) ? b.source : null);
            }
            addRotPool(b.tx, b.ty, b.rx, b.life);
            sfx.play('chomp');
        }
        for (let i = 0; i < 10; i++) particles.push(new Particle(b.tx, b.ty - 4, i % 2 ? '#b6ff2a' : '#6ab81a', 0, { x: (Math.random() - 0.5) * 6, y: -1 - Math.random() * 3 }));
    }
    d.rotGlobs = d.rotGlobs.filter(b => b.t < b.max);
}

// --- Desenho ---
// Mancha da piscina (uma imagem por piscina): borda escura, lodo, luz por dentro e restos boiando
function rotBlob(p) {
    const M = 8, c = document.createElement('canvas');
    c.width = Math.ceil(p.rx * 2 + M * 2);
    c.height = Math.ceil(p.ry * 2 + M * 2);
    const g = c.getContext('2d');
    g.translate(c.width / 2, c.height / 2);
    const r = seeded(p.seed), a1 = r() * 6, a2 = r() * 6;
    const blob = (k, dy = 0) => {
        g.beginPath();
        for (let i = 0; i < 48; i++) {
            const a = i / 48 * Math.PI * 2, w = k * (1 + 0.035 * Math.sin(a * 3 + a1) + 0.025 * Math.sin(a * 7 + a2));
            g.lineTo(Math.cos(a) * p.rx * w, Math.sin(a) * p.ry * w + dy);
        }
        g.closePath(); g.fill();
    };
    g.fillStyle = '#140c10'; blob(1.04);
    g.fillStyle = '#3c5214'; blob(1);
    g.fillStyle = '#5f8a1c'; blob(0.93, 2);
    g.fillStyle = '#7cb024'; blob(0.78, 3);
    g.fillStyle = 'rgba(182, 255, 42, 0.35)'; blob(0.5, 4);
    for (let i = 0; i < p.rx / 7; i++) {
        const a = r() * 6.3, k = r() * 0.8, x = Math.cos(a) * p.rx * k, y = Math.sin(a) * p.ry * k;
        g.fillStyle = r() < 0.5 ? 'rgba(40, 60, 14, 0.5)' : 'rgba(214, 255, 120, 0.35)';
        g.beginPath(); g.ellipse(x, y, 4 + r() * 9, 1.5 + r() * 2.5, 0, 0, Math.PI * 2); g.fill();
    }
    if (p.rx > 65) { // uma caveirinha boiando
        const x = (r() - 0.5) * p.rx, y = (r() - 0.5) * p.ry * 0.7;
        g.fillStyle = '#d8caa4'; g.fillRect(x - 5, y - 5, 10, 7); g.fillRect(x - 3, y + 2, 6, 2);
        g.fillStyle = '#1c1610'; g.fillRect(x - 3, y - 2, 2, 3); g.fillRect(x + 2, y - 2, 2, 3);
    }
    return c;
}

function drawRotPools() {
    const d = district;
    if (!d.rotPools || (!d.rotPools.length && !d.rotGlobs.length)) return;
    const v = districtVisible(), t = d.steps;
    for (const p of d.rotPools) {
        if (p.x + p.rx * 1.5 < v.left || p.x - p.rx * 1.5 > v.right || p.y + p.ry * 1.5 < v.top || p.y - p.ry * 1.5 > v.bottom) continue;
        if (!p.img) p.img = rotBlob(p);
        const s = rotScale(p);
        if (s <= 0) continue;
        ctx.drawImage(p.img, p.x - p.img.width * s / 2, p.y - p.img.height * s / 2, p.img.width * s, p.img.height * s);
        // aviso da maré: até onde ela vai chegar
        if (d.rotTide && !p.life && p.room === d.current && d.rotTide.t < ROT_TIDE_WARN + ROT_TIDE_GROW) {
            ctx.save();
            ctx.strokeStyle = `rgba(255, 59, 107, ${0.5 + 0.4 * Math.sin(t * 0.4)})`;
            ctx.lineWidth = 2;
            ctx.setLineDash([9, 6]);
            ctx.beginPath(); ctx.ellipse(p.x, p.y, p.rx * ROT_TIDE_SCALE, p.ry * ROT_TIDE_SCALE, 0, 0, Math.PI * 2); ctx.stroke();
            ctx.restore();
        }
        // bolhas: crescem, estouram e nascem em outro lugar
        for (let i = 0; i < (p.rx > 65 ? 5 : 3); i++) {
            const c = t * 0.014 + i * 0.37 + p.seed % 97, k = c % 1, n = Math.floor(c) * 2.4 + i * 1.9 + p.seed;
            const x = p.x + Math.cos(n) * p.rx * 0.65 * s, y = p.y + Math.sin(n * 1.7) * p.ry * 0.6 * s;
            if (k < 0.8) {
                const r = 1.5 + k * 5;
                ctx.fillStyle = '#a4e03a'; ctx.beginPath(); ctx.arc(x, y - r * 0.4, r, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#e6ffb0'; ctx.fillRect(x - r * 0.4, y - r, 2, 2);
            } else {
                ctx.strokeStyle = `rgba(214, 255, 120, ${(1 - k) * 4})`; ctx.lineWidth = 1.5;
                ctx.beginPath(); ctx.ellipse(x, y, 6 + (k - 0.8) * 40, 3 + (k - 0.8) * 20, 0, 0, Math.PI * 2); ctx.stroke();
            }
        }
    }
    // ondinhas em volta de quem está dentro
    for (const f of fighters) {
        if (f.isMob || !alive(f) || !(f.rotTime > 0) || !inRot(f)) continue;
        const k = (t % 30) / 30;
        ctx.strokeStyle = `rgba(226, 255, 150, ${0.9 * (1 - k)})`; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(f.x, f.y, 14 + k * 20, 6 + k * 9, 0, 0, Math.PI * 2); ctx.stroke();
    }
    // onde cada cuspe vai cair
    for (const b of d.rotGlobs) {
        const k = b.t / b.max;
        ctx.fillStyle = `rgba(255, 40, 60, ${0.08 + 0.14 * k})`; ctx.strokeStyle = 'rgba(255, 59, 107, 0.8)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(b.tx, b.ty, b.rx, b.rx * 0.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
}

// Por cima dos lutadores: o cuspe voando e o contador da podridão
const rotVendorsOverlayBase = drawVendorsOverlay;
drawVendorsOverlay = function () {
    rotVendorsOverlayBase();
    const d = district;
    for (const b of d.rotGlobs || []) {
        const k = b.t / b.max, r = 6 + b.rx * 0.08;
        const x = b.x0 + (b.tx - b.x0) * k, y = b.y0 + (b.ty - b.y0) * k - b.z0 * (1 - k) - Math.sin(k * Math.PI) * GLOB_ARC;
        ctx.fillStyle = '#3c5214'; ctx.beginPath(); ctx.arc(x, y, r + 2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#8ad02a'; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e6ffb0'; ctx.fillRect(x - r * 0.5, y - r * 0.6, 3, 3);
    }
    for (const f of fighters) {
        if (f.isMob || !alive(f) || !(f.rotTime > 0)) continue;
        const k = Math.min(1, f.rotTime / ROT_DEATH_TIME), danger = k > 0.6;
        const x = f.x, y = f.y - f.z - f.height - 46;
        ctx.save();
        if (danger && d.steps % 12 < 6) ctx.translate(0, -2);
        ctx.fillStyle = 'rgba(8, 10, 4, 0.85)';
        ctx.fillRect(x - 34, y - 9, 68, 18);
        ctx.strokeStyle = danger ? '#ff3b3b' : '#b6ff2a'; ctx.lineWidth = 1.5;
        ctx.strokeRect(x - 34, y - 9, 68, 18);
        ctx.fillStyle = danger ? '#ff3b3b' : '#5a8a1a';
        ctx.fillRect(x - 14, y - 5, 44 * k, 10);
        ctx.font = '13px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillStyle = '#ffffff';
        ctx.fillText('☠', x - 24, y + 1);
        ctx.font = 'bold 10px Orbitron, sans-serif';
        ctx.fillText(((ROT_DEATH_TIME - f.rotTime) / 60).toFixed(1), x + 8, y + 1);
        ctx.restore();
    }
};

// Ligadas nos perigos dos chefes (atualizados e desenhados a cada passo do distrito)
const rotUpdateHazardsBase = updateBossHazards;
updateBossHazards = function () {
    rotUpdateHazardsBase();
    updateRot();
};
const rotDrawHazardsBase = drawBossHazards;
drawBossHazards = function () {
    drawRotPools();
    rotDrawHazardsBase();
};
// Aqui o vômito da Abominação vira piscina de podridão, com a mesma regra das outras
const rotToxicBase = addToxicPool;
addToxicPool = function (x, y) {
    if (district && district.world === 'rot') return addRotPool(x, y, TOXIC_RADIUS, TOXIC_LIFE);
    return rotToxicBase(x, y);
};

// =====================================================================
// Inimigos: Zumbi derretido e Larva
// =====================================================================
Object.assign(ENEMY_TYPES, {
    // Larva: rápida e fraca, dá botes
    rotmaggot: { name: 'Larva', hp: 42, damage: 6, speed: 2.7, radius: 13, height: 60, reach: 18, windup: 14, cooldown: 44, push: 2, lunge: 6 },
    // Zumbi derretido: luta igual ao Zumbi (inimigos.js); ao cair, termina de derreter e deixa uma piscina passageira
    rotzombie: { ...ENEMY_TYPES.zombie, name: 'Zumbi derretido' },
});
const MELT_POOL = 48, MELT_POOL_LIFE = 360; // 6 s
const MELT_SPREAD = 14;                     // distância máxima do corpo
const MELT_WALL_GAP = 8;                    // encostado na parede, a piscina ainda nasce embaixo do corpo

const rotOnKillBase = districtOnKill;
districtOnKill = function (mob, killer) {
    rotOnKillBase(mob, killer);
    if (!district || mob.characterType !== 'rotzombie') return;
    const a = Math.random() * Math.PI * 2, far = Math.random() * MELT_SPREAD;
    addRotPool(mob.x + Math.cos(a) * far, mob.y + Math.sin(a) * far * 0.5, MELT_POOL, MELT_POOL_LIFE, MELT_WALL_GAP);
    for (let i = 0; i < 10; i++) particles.push(new Particle(mob.x + (Math.random() - 0.5) * 24, mob.y - 10 - Math.random() * 30, i % 2 ? '#8fb45c' : '#b6ff2a', 0, { x: (Math.random() - 0.5) * 3, y: -Math.random() * 2 }));
};

// =====================================================================
// Rei Podre: o chefe
// =====================================================================
// Um monte de carne podre com a boca na barriga. Vômito: cospe podridão em cima de cada jogador e em volta, e cada
// cuspe vira piscina. Mergulho: afunda no chão, persegue o jogador por baixo e sai num círculo marcado (debaixo da
// terra não leva dano). Larvas: bota Larvas para fora. Na fúria vem também a Maré: as piscinas da sala incham.
ELITE_TYPES.rotking = { name: 'Rei Podre', hp: 1400, damage: 14, speed: 1.3, radius: 40, height: 168, reach: 46, windup: 28, cooldown: 70, push: 7 };
const KING_VOMIT_T = 40, KING_VOMIT_SHOTS = 3, KING_VOMIT_SHOTS_RAGE = 5, KING_VOMIT_DAMAGE = 14, KING_POOL = 62, KING_POOL_LIFE = 420;
const KING_SINK = 34, KING_CHASE = 70, KING_LOCK = 28, KING_RISE = 16, KING_RISE_RADIUS = 105, KING_RISE_DAMAGE = 28;
const KING_MAGGOTS = 3, KING_MAGGOTS_MAX = 5, KING_TIDE_GAP = 900;

class RotKing extends DistrictBoss {
    // Quanto do corpo está debaixo do chão (0 = todo para fora, 1 = sumiu)
    buried() {
        const s = this.skill;
        if (!s || this.isDead) return 0;
        if (s.kind === 'sink') return 1 - s.t / KING_SINK;
        if (s.kind === 'under') return 1;
        if (s.kind === 'rise') return s.t / KING_RISE;
        return 0;
    }

    takeDamage(damage, effect, attacker) {
        if (this.buried() > 0.6) return true;
        return super.takeDamage(damage, effect, attacker);
    }

    startSkill(target) {
        const maggots = fighters.filter(f => f.characterType === 'rotmaggot' && alive(f)).length;
        const options = ['spew', 'spew', 'sink', 'sink'].filter(k => k !== this.lastSkill);
        if (maggots + KING_MAGGOTS <= KING_MAGGOTS_MAX) options.push('maggots');
        let kind = options[Math.floor(Math.random() * options.length)];
        if (this.rage() && district.steps > (this.tideAt || 0)) kind = 'tide';
        this.lastSkill = kind;
        this.walkFrame = null; this.moveX = 0; this.moveY = 0;
        const say = text => floatingTexts.push(new FloatingText(this.x, this.y - this.height - 10, text, '#b6ff2a'));
        if (kind === 'spew') { this.skill = { kind, t: KING_VOMIT_T }; sfx.play('boss_roar'); }
        else if (kind === 'sink') { this.skill = { kind, t: KING_SINK }; sfx.play('boss_fire'); }
        else if (kind === 'maggots') {
            for (let i = 0; i < KING_MAGGOTS; i++) {
                const a = (i / KING_MAGGOTS) * Math.PI * 2 + Math.random();
                const m = new DistrictEnemy('rotmaggot', this.x + Math.cos(a) * 55, this.y + Math.sin(a) * 32, district.scale);
                m.spawnTimer = 8;
                m.chipValue = 1; // as que ele solta valem menos que as da sala
                fighters.push(m);
            }
            say('LARVAS!');
            sfx.play('chomp');
            this.skillCd = 150 * this.cdMul;
        } else {
            district.rotTide = { t: 0 };
            this.tideAt = district.steps + KING_TIDE_GAP;
            say('A MARÉ SOBE!');
            screenShake = Math.max(screenShake, 8);
            sfx.play('boss_roar');
            this.skillCd = 110;
        }
        return true;
    }

    runSkill(target) {
        const s = this.skill;
        if (!['spew', 'sink', 'under', 'rise'].includes(s.kind)) return super.runSkill(target);
        s.t--;
        if (s.kind === 'spew') {
            this.isAttacking = true; this.attackType = 'punch'; this.attackWindup = 0; this.attackAge = 2; // bocarra aberta
            if (s.t > 0) return;
            const spots = fighters.filter(f => !f.isMob && alive(f)).map(f => ({ x: f.x, y: f.y }));
            const base = Math.max(1, spots.length), n = Math.max(base, this.rage() ? KING_VOMIT_SHOTS_RAGE : KING_VOMIT_SHOTS);
            while (spots.length < n) {
                const a = Math.random() * Math.PI * 2, c = spots[spots.length % base] || target, far = 120 + Math.random() * 90;
                spots.push({ x: c.x + Math.cos(a) * far, y: c.y + Math.sin(a) * far * 0.6 });
            }
            spots.forEach((p, i) => spitRot(this, this.height * 0.4, p.x, p.y, KING_POOL, KING_POOL_LIFE, Math.round(KING_VOMIT_DAMAGE * this.damageScale()), GLOB_FLIGHT + 6 + i * 5));
            sfx.play('boss_fire');
            this.endSkill(150);
        } else if (s.kind === 'sink') {
            if (s.t <= 0) this.skill = { kind: 'under', t: KING_CHASE };
        } else if (s.kind === 'under') {
            // persegue por baixo; no fim, trava o ponto
            if (s.t > KING_LOCK) {
                const dir = directionTo(this, target), step = Math.min(7, distance(this, target));
                this.x += dir.x * step; this.y += dir.y * step;
            }
            this.x = Math.max(arena.left + 40, Math.min(arena.right - 40, this.x));
            this.y = Math.max(arena.top + 40, Math.min(arena.bottom - 20, this.y));
            if (s.t % 6 === 0) particles.push(new Particle(this.x + (Math.random() - 0.5) * 60, this.y, '#6ab81a', 0, { x: (Math.random() - 0.5) * 2, y: -1.5 - Math.random() * 2 }));
            if (s.t > 0) return;
            for (const p of this.playersNear(this.x, this.y, KING_RISE_RADIUS)) {
                if (Math.hypot(p.x - this.x, (p.y - this.y) * 2) > KING_RISE_RADIUS + p.radius) continue; // o círculo desenhado é achatado
                this.hitPlayer(p, KING_RISE_DAMAGE * this.damageScale(), directionTo(this, p), 10);
            }
            screenShake = Math.max(screenShake, 12);
            sfx.play('boss_slam');
            for (let i = 0; i < 26; i++) {
                const a = (i / 26) * Math.PI * 2;
                particles.push(new Particle(this.x + Math.cos(a) * 34, this.y + Math.sin(a) * 14, i % 2 ? '#b6ff2a' : '#5a8a1a', 0, { x: Math.cos(a) * 5, y: Math.sin(a) * 2 - 2 }));
            }
            this.skill = { kind: 'rise', t: KING_RISE };
        } else if (s.t <= 0) this.endSkill(130);
    }

    drawWarnings() {
        const s = this.skill;
        if (!s || this.isDead) return;
        if (s.kind !== 'sink' && s.kind !== 'under') return super.drawWarnings();
        const t = district.steps, k = s.kind === 'under' ? 1 - s.t / KING_CHASE : 0;
        ctx.save();
        ctx.fillStyle = 'rgba(60, 82, 20, 0.85)';
        ctx.beginPath(); ctx.ellipse(this.x, this.y, 52 + Math.sin(t * 0.3) * 4, 22, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#7cb024';
        ctx.beginPath(); ctx.ellipse(this.x, this.y + 1, 38 + Math.sin(t * 0.3 + 1) * 4, 14, 0, 0, Math.PI * 2); ctx.fill();
        if (s.kind === 'under') {
            ctx.strokeStyle = 'rgba(255, 59, 107, 0.85)'; ctx.lineWidth = 2; ctx.fillStyle = 'rgba(255, 40, 60, 0.12)';
            ctx.beginPath(); ctx.ellipse(this.x, this.y, KING_RISE_RADIUS, KING_RISE_RADIUS * 0.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = 'rgba(255, 59, 107, 0.35)';
            ctx.beginPath(); ctx.ellipse(this.x, this.y, KING_RISE_RADIUS * k, KING_RISE_RADIUS * 0.5 * k, 0, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
    }

    draw() {
        const k = this.buried();
        if (k >= 1) return;
        if (k <= 0) return super.draw();
        ctx.save();
        ctx.beginPath(); ctx.rect(this.x - 220, this.y - 400, 440, 406); ctx.clip();
        const z = this.z;
        this.z = -k * this.height;
        super.draw();
        this.z = z;
        ctx.restore();
    }
}

const rotMakeBossBase = makeDistrictBoss;
makeDistrictBoss = function (kind, x, y, scale, humans) {
    if (kind === 'rotking') return new RotKing(kind, x, y, scale, humans);
    return rotMakeBossBase(kind, x, y, scale, humans);
};
// Ao cair, a maré baixa e as piscinas que ele cuspiu secam
const rotEliteDownBase = onEliteDown;
onEliteDown = function (e) {
    rotEliteDownBase(e);
    if (!e.isDistrictBoss || !district.rotPools) return;
    district.rotTide = null;
    district.rotGlobs = [];
    for (const p of district.rotPools) if (p.life) p.life = Math.min(p.life, 30);
};
