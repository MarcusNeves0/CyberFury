// --- Distrito Zero: inimigos comuns e elites ---
// Inimigos leves que vêm em ondas nas salas do Distrito Zero (distrito.js). Cada um é um Fighter do time 1 com
// atualização e desenho próprios (como as torres da Matriarca), então todos os golpes dos lutadores funcionam neles.
// Sprites 64x64 no mesmo formato do characters.js (desenhados por código e conferidos no navegador).

// --- Zumbi (inimigo do Distrito Zero) ---
// Corpo curvado, braços esticados para a frente e um olho cibernético vermelho (o implante que o corrompeu).
pixelCharacters.zombie = {
    size: 64,
    legStart: 46,
    palette: {
        K: OUTLINE, G: '#7fae6a', g: '#557a48', E: '#ff3b3b', e: '#ffb0a0', T: '#4a3a5a', t: '#33283f', P: '#3a3328', p: '#26211a', M: '#8a93a6', m: '#565d6e', H: '#2a2a22', W: '#e8e0c8', B: '#7a1f2a',
    },
    idle: [
        '',
        '',
        '',
        '',
        '',
        '',
        '...............................K.K..K..K',
        '..............................KHKHKKHKKHKKK',
        '..............................KGHGHGGHGGHGGKK',
        '.............................KgggMMMMMMGGGGGGK',
        '.............................KgggMMEMMMGGGGGGK',
        '.............................KgggmmmmmmGGGGGGK',
        '.............................KgmgGGGGGGGGGGGGK',
        '.............................KmmgGGGGGGEEEGGGK',
        '.............................KmggGGGGGGEeEGHGK',
        '............................KmgggGGGGGGEEEGGGK',
        '...........................KmmgggGGGGGGGGGGGGK',
        '...........................KmKgggGGGGGGGGGGGGK',
        '............................KKgggGGGGGGGGGGGGK',
        '.............................KgggGGGGGGHWHWHHK',
        '.............................KgggGGGGGGHHHHHHK',
        '.............................KgggGGGGGGGGGGGGK',
        '.............................KgggGGGGGGGGGGGGK',
        '.............................KgggGGGGGGGGGGGGKKKKKKKK',
        '............................KttTTTTTTTTTTTTtttttgggggK',
        '............................KttTTTTTtttttttttttgggggggK',
        '............................KttTTTTttttttttttttgggggggK',
        '...........................KttTTTTTTTTTTTTTTTTTTTggggKKK',
        '...........................KttTTTTTTTTTTTTTTTTTTTTGGGGGGK',
        '...........................KttTTTTTTTTTTTTTTTTTTTGGGGGGGGK',
        '..........................KttTTTTTTTTTTTTTTTTTTTTGGGGGGGGK',
        '..........................KttTTTTGGGTTTTTTTTTTTTTTGGGGGGGK',
        '..........................KttTTTTGGGTTTTTTTTTKKKKKKKKKKKK',
        '.........................KttTTTTTGGGTTTTTTTTK',
        '.........................KttTTTTTTgTTTTTTTTTK',
        '.........................KttTTTTTTTTTTTTTTTTK',
        '........................KttTTTTTTTTTTTTTTTTK',
        '........................KttTTTTTTTTTTTTTTTTK',
        '........................KttTTGGTTTTTTTTTTTTK',
        '.......................KttTTTGGTTTTTTTTTTTK',
        '.......................KttTTTGGTTTTTTTTTTTK',
        '.......................KttTTTTTTTTTTBTTTTTK',
        '......................KttTTTTTTTTTTTTTTTTK',
        '......................KttTTTTTTTTTTTTTTTTK',
        '......................KpppppppppppppppppppK',
        '......................KpppppppppppppppppppK',
        '.......................KppPPPPPKKppPPPPPKK',
        '.......................KppPPPPPKKppPPPPPK',
        '.......................KppPPPPPKKppPPPPPK',
        '.......................KppPPPPPKKppPPPPPK',
        '.......................KppPPPPPKKppPGPPPK',
        '.......................KppPPPPPKKppPPPPPK',
        '.......................KppPPGPPKKppPPPPPK',
        '.......................KppPPPGPKKppPPPPPK',
        '.......................KppPPPPPKKppPPPPPK',
        '.......................KppPPPPPKKppPPPPPK',
        '.......................KppPPPPPKKppPPPPPKK',
        '......................KHHHHHHHHHKHHHHHHHHHK',
        '......................KHHHHHHHHHKHHHHHHHHHK',
        '......................KHHHHHHHHHKHHHHHHHHHK',
        '......................KHHHHHHHHHKHHHHHHHHHK',
        '......................KHHHHHHHHHKHHHHHHHHHK',
        '.......................KKKKKKKKK.KKKKKKKKK',
    ],
    attack: {
        18: '............................KKgggGGGGGHWHWHWHK',
        19: '.............................KgggGGGGGHHHHHHHK..........KKKKK',
        20: '.............................KgggGGGGGHHHHHHHK.....KKKKKgggggK',
        21: '.............................KgggGGGGGHHWHWHHK.KKKKttttgggggggK',
        22: '.............................KgggGGGGGGGGGGGGKKttttttttgggggggK',
        23: '.............................KgggGGGGGGGGGGGGtttttttttttgggggKKK',
        24: '............................KttTTTTTTTTttttttttttttttTTTTTGGGGGG',
        25: '............................KttTTTTTtttttttttTTTTTTTTTTTTGGGGGGG',
        26: '............................KttTTTTttTTTTTTTTTTTTTTTTTTTTGGGGGGG',
        27: '...........................KttTTTTTTTTTTTTTTTTTTTTTTTTTTTTGGGGGG',
        28: '...........................KttTTTTTTTTTTTTTTTTTTTTTTTTTTTTTKKKKK',
        29: '...........................KttTTTTTTTTTTTTTTTTTTTTTKKKKKKKK',
        30: '..........................KttTTTTTTTTTTTTTTTTKKKKKK',
        31: '..........................KttTTTTGGGTTTTTTTTTK',
        32: '..........................KttTTTTGGGTTTTTTTTTK',
    },
};
characterArt.zombie = makePixelArt('zombie');

// --- Mini-Robô (inimigo do Distrito Zero) ---
// Caixa de metal com viseira, antena e braço-canhão; a viseira fica vermelha quando ele vai atirar.
pixelCharacters.minirobot = {
    size: 64,
    legStart: 47,
    palette: {
        K: OUTLINE, M: '#9aa3b8', m: '#5a6270', D: '#2a2f3a', V: '#3ff6ff', v: '#1a8aa0', W: '#ffffff', R: '#ff3b3b', Y: '#ffe34a', y: '#ff8a2a', O: '#ffb347', G: '#3a3f4c',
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
        '................................KKKK',
        '...............................KRWRRK',
        '...............................KRRRRK',
        '...............................KRRRRK',
        '................................KmKK',
        '................................KmK',
        '................................KmK',
        '................................KmK',
        '................................KmK',
        '................................KmK',
        '................................KmK',
        '......................KKKKKKKKKKKmKKKKKKKKKKK',
        '.....................KmmmWWWWWWWWWWWWWWWWWWWWK',
        '.....................KmmmWWWWWWWWWWWWWWWWWWWWK',
        '.....................KmmmMMMMMMMMMMMMMMMMMMMMK',
        '.....................KmmmMMMMMMMMMMMMMMMMMMMMK',
        '.....................KmmmMMMMMMMMMMMMMMMMMMMMK',
        '.....................KmmmMMMDDDDDDDDDDDDDDDDDK',
        '.....................KmmmMMMDVVVVVVVVVVVVVVVVK',
        '.....................KmmmMMMDVVVVVVVVVWWWWVVVK',
        '.....................KmmmMMMDVVVVVVVVVWWWWVVVK',
        '.....................KmmmMMMDVVVVVVVVVWWWWVVVK',
        '..................KKKKmmmMMMDvvvvvvvvvvvvvvvvK',
        '.................KmmmmmmmMMMDDDDDDDDDDDDDDDDDK',
        '.................KmmmmmmmMMMMMMMMMMMMMMMMMMMMK......KKKKK',
        '.................KmmmmmmmMMMMMMMMMMMMMMMMMMMMKKKKKKKDDDDDK',
        '.................KmmmmmmmMMMMMMMMMMMMMMMMMMMMMMMMMMMDDDDDK',
        '.................KmmmmmmmMMDDDDDDDDDDDMMMMMMMMMMMMMMDDDDGGK',
        '.................KmmmmmmmMMDDDDDDDDDDDMMmmmmmmmmmmmmDDDDGGK',
        '.................KmmmmmmmMMDDVDODVDRDDMMmmmmmmmmmmmmDDDDGGK',
        '.................KmmmmmmmMMDDDDDDDDDDDMMmmmmmmmmmmmmDDDDDK',
        '.................KmmmmmmmMMDDGGGGGGGDDMMMMMMMKKKKKKKDDDDDK',
        '..................KKKKmmmMMDDDDDDDDDDDMMMMMMMK......KKKKK',
        '.....................KmmmMMMMMMMMMMMMMMMMMMMMK',
        '.....................KmmmMMMMMMMMMMMMMMMMMMMMK',
        '.....................KmmmmmmmmmmmmmmmmmmmmmmmK',
        '.....................KmmmmmmmmmmmmmmmmmmmmmmmK',
        '.....................KmmmmmmmmmmmmmmmmmmmmmmmK',
        '......................KKKDDDDDDKKKKDDDDDDKKKK',
        '........................KDDDDDDK..KDDDDDDK',
        '........................KDDDDDDK..KDDDDDDK',
        '........................KDDDDDDK..KDDDDDDK',
        '........................KDDDDDDK..KDDDDDDK',
        '........................KDDDDDDK..KDDDDDDK',
        '.......................KKDDDDDDKKKKDDDDDDKK',
        '......................KGGGGGGGGGGGGGGGGGGGGK',
        '......................KGGGGGGGGGGGGGGGGGGGGK',
        '......................KGGGGGGGGGGGGGGGGGGGGK',
        '......................KGmGmGmGmGGGmGmGmGmGGK',
        '......................KGGGGGGGGGGGGGGGGGGGGK',
        '......................KGGGGGGGGGGGGGGGGGGGGK',
        '.......................KKKKKKKKKKKKKKKKKKKK',
    ],
    attack: {
        28: '.....................KmmmMMMDRRRRRRRRRRRRRRRRK',
        29: '.....................KmmmMMMDRRRRRRRRRWWWWRRRK',
        30: '.....................KmmmMMMDRRRRRRRRRWWWWRRRK',
        31: '.....................KmmmMMMDRRRRRRRRRWWWWRRRK',
        32: '..................KKKKmmmMMMDyyyyyyyyyyyyyyyyK................K',
        33: '.................KmmmmmmmMMMDDDDDDDDDDDDDDDDDK...............KYK',
        34: '.................KmmmmmmmMMMMMMMMMMMMMMMMMMMMK......KKKKK.KKKKK',
        35: '.................KmmmmmmmMMMMMMMMMMMMMMMMMMMMKKKKKKKDDDDDKYYYYK',
        36: '.................KmmmmmmmMMMMMMMMMMMMMMMMMMMMMMMMMMMDDDDDKYWWWWK',
        37: '.................KmmmmmmmMMDDDDDDDDDDDMMMMMMMMMMMMMMDDDDGGYWWWWK',
        38: '.................KmmmmmmmMMDDDDDDDDDDDMMmmmmmmmmmmmmDDDDGGYWWWWY',
        39: '.................KmmmmmmmMMDDVDODVDRDDMMmmmmmmmmmmmmDDDDGGYWWWWK',
        40: '.................KmmmmmmmMMDDDDDDDDDDDMMmmmmmmmmmmmmDDDDDKYWWWWK',
        41: '.................KmmmmmmmMMDDGGGGGGGDDMMMMMMMKKKKKKKDDDDDKYYYYK',
        42: '..................KKKKmmmMMDDDDDDDDDDDMMMMMMMK......KKKKK.KKKKK',
        43: '.....................KmmmMMMMMMMMMMMMMMMMMMMMK...............KYK',
        44: '.....................KmmmMMMMMMMMMMMMMMMMMMMMK................K',
    },
};
characterArt.minirobot = makePixelArt('minirobot');

// --- Abominação (inimigo do Distrito Zero) ---
// Elite das salas da Praça Neon: zumbi gigante e costurado, pele roxa pálida e pontos de linha pelo corpo.
pixelCharacters.abomination = {
    size: 64,
    legStart: 46,
    palette: {
        K: OUTLINE, G: '#9c8fb0', g: '#6e6386', E: '#ff3b3b', e: '#ffb0a0', T: '#3a2a2a', t: '#261a1a', P: '#2e2a3a', p: '#1e1a28', M: '#8a93a6', m: '#565d6e', H: '#2a2a22', W: '#e8e0c8', B: '#8a1f2a', U: '#f0e6c8',
    },
    idle: [
        '',
        '',
        '',
        '',
        '',
        '',
        '...............................K.K..K..K',
        '..............................KHKHKKHKKHKKK',
        '..............................KGHGHGGHGGHGGKK',
        '.............................KgggMMMMMMGGGGGGK',
        '.............................KgggMMEMMMGGGGGGK',
        '.............................KgggmmmmmmGGGGGGK',
        '.............................KgmgGGGGGGGGGGGGK',
        '.............................KmmgGEEGGGEEEGGGK',
        '.............................KmggGEEGGGEeEGHGK',
        '............................KmggUGGGUGGEUEGGUK',
        '...........................KmmgUgUGUGUGUGUGUGK',
        '...........................KmKgggGUGGGUGGGUGGK',
        '............................KKgggGGGGGGGGGGGGK',
        '.............................KgggGGGGGGHWHWHHK',
        '.............................KgggGGGGGGHHHHHHK',
        '.............................KgggGGGGGGGGGGGGK',
        '............................KMmggGGGGGGGGGGMmK',
        '.............................KgggGGGGGGGGGGGGKKKKKKKK',
        '............................KttTTTTTTTTTTTTtttttgggggK',
        '.........................KKKKttTTTTTtttttttttttgggggggK',
        '........................KUBUKttTTTTttttttttttttgggggggK',
        '.........................KBKttTTTTTTTTTTTTTTTTTTTggggKKK',
        '..........................KBttTTTTTTTTTTUTTUTTUTTUGGGGGGK',
        '.........................KUBUtTTTTTTTTTTTTTTTTTTTGGGGGGGGK',
        '..........................KtBTTTTTTTTTTTTTTTTTTTTGGGGGGGGK',
        '..........................KtBTTTTGGGTTTTTTTTTTTTTTGGGGGGGK',
        '..........................KtUBUTTGGGTTTTUTTUTKUKKUKKKKKKK',
        '.........................KttTBTTTGGGTTTTTTTTK.K..K',
        '.........................KttTTBTTTgTTTTTTTTTK',
        '.........................KttTUBUTTTTTTTTTTTTK',
        '........................KttTTTTBTTTTTTTTTTTK',
        '........................KttTTTTBTTTTTTTTTTTK',
        '........................KttTTGGUBUTTTTTTTTTK',
        '.......................KttTTTGGTBTTTTTTTTTK',
        '.......................KttTTTGGTTBTTTTTTTTK',
        '.......................KttTTTTTTUBUTBTTTTTK',
        '......................KttTTTTTTTTTBTTTTTTK',
        '......................KttTTTTTTTTTBTTTTTTK',
        '......................KpppppppppppppppppppK',
        '......................KpppppppppppppppppppK',
        '.......................KppPPPPPKKppPPPPPKK',
        '.......................KppPPPPPKKppPPPPPK',
        '.......................KppPPPPPKKppPPPPPK',
        '.......................KppPPPPPKKppPPPPPK',
        '.......................KppPPPPPKKppPGPPPK',
        '.......................KppPPPPPKKppPPPPPK',
        '.......................KppPPGPPKKppPPPPPK',
        '.......................KppPPPGPKKppPPPPPK',
        '.......................KppPPPPPKKppPPPPPK',
        '.......................KppPPPPPKKppPPPPPK',
        '.......................KppPPPPPKKppPPPPPKK',
        '......................KHHHHHHHHHKHHHHHHHHHK',
        '......................KHHHHHHHHHKHHHHHHHHHK',
        '......................KHHHHHHHHHKHHHHHHHHHK',
        '......................KHHHHHHHHHKHHHHHHHHHK',
        '......................KHHHHHHHHHKHHHHHHHHHK',
        '.......................KKKKKKKKK.KKKKKKKKK',
    ],
    attack: {
        18: '............................KKgggGGGGGHWHWHWHK',
        19: '.............................KgggGGGGGHHHHHHHK..........KKKKK',
        20: '.............................KgggGGGGGHHHHHHHK.....KKKKKgggggK',
        21: '.............................KgggGGGGGHHWHWHHK.KKKKttttgggggggK',
        22: '............................KMmggGGGGGGGGGGMmKKttttttttgggggggK',
        23: '.............................KgggGGGGGGGGGGGGtttttttttttgggggKKK',
        24: '............................KttTTTTTTTTtUttUttUttUttUTTUTTUGGGGG',
        25: '.........................KKKKttTTTTTtttttttttTTTTTTTTTTTTGGGGGGG',
        26: '........................KUBUKttTTTTttTTTTTTTTTTTTTTTTTTTTGGGGGGG',
        27: '.........................KBKttTTTTTTTTTTTTTTTTTTTTTTTTTTTTGGGGGG',
        28: '..........................KBttTTTTTTTTTTUTTUTTUTTUTTUTTUTTUKKKKK',
        29: '.........................KUBUtTTTTTTTTTTTTTTTTTTTTTKKKKKKKK',
        30: '..........................KtBTTTTTTTTTTTTTTTTKKKKKK',
        31: '..........................KtBTTTTGGGTTTTTTTTTK',
        32: '..........................KtUBUTTGGGTTTTTTTTTK',
        33: '.........................KttTBTTTGGGTTTTTTTTK',
    },
};
characterArt.abomination = makePixelArt('abomination');

// --- Sentinela (inimigo do Distrito Zero) ---
// Elite das salas do Telhado: robô de segurança grande, blindagem escura, viseira laranja e ombreiras.
pixelCharacters.sentinel = {
    size: 64,
    legStart: 47,
    palette: {
        K: OUTLINE, M: '#5a6378', m: '#363d4c', D: '#1c2028', V: '#ffb347', v: '#b86a10', W: '#fff1c0', R: '#ff3b3b', Y: '#ffe34a', y: '#ff8a2a', O: '#ffb347', G: '#2a2f3a', S: '#ff8a2a',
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
        '................................KKKK',
        '...............................KRWRRK',
        '...............................KRRRRK',
        '...............................KRRRRK',
        '................................KmKK',
        '................................KmK',
        '................................KmK',
        '................................KmK',
        '................................KmK',
        '................................KmK',
        '................................KmK',
        '.................KKKKKKKKKKKKKKKKmKKKKKKKKKKKKKKKK',
        '................KWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWK',
        '................KMMMMMMMMMWWWWWWWWWWWWWWWMMMMMMMMMK',
        '................KMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMK',
        '................KMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMK',
        '................KMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMK',
        '................KMMMMMMMMMMMDDDDDDDDDDDDDMMMMMMMMMK',
        '.................KKKKKmmmMMMDVVVVVVVVVVVVVVVVKKKKK',
        '.....................KmmmMMMDVVVVVVVVVWWWWVVVK',
        '.....................KmmmMMMDVVVVVVVVVWWWWVVVK',
        '.....................KmmmMMMDVVVVVVVVVWWWWVVVK',
        '..................KKKKmmmMMMDvvvvvvvvvvvvvvvvK',
        '.................KmmmmmmmMMMDDDDDDDDDDDDDDDDDK',
        '.................KmmmmmmmMMMMMMMMMMMMMMMMMMMMK......KKKKK',
        '.................KmmmmmmmMSSDDSSDDSSDDSSDDSMMKKKKKKKDDDDDK',
        '.................KmmmmmmmMMMMMMMMMMMMMMMMMMMMMMMMMMMDDDDDK',
        '.................KmmmmmmmMMDDDDDDDDDDDMMMMMMMMMMMMMMDDDDGGK',
        '.................KmmmmmmmMMDDDDDDDDDDDMMmmmmmmmmmmmmDDDDGGK',
        '.................KmmmmmmmMMDDVDODVDRDDMMmmmmmmmmmmmmDDDDGGK',
        '.................KmmmmmmmMMDDDDDDDDDDDMMmmmmmmmmmmmmDDDDDK',
        '.................KmmmmmmmMMDDGGGGGGGDDMMmmmmmmmmmmmmDDDDDK',
        '..................KKKKmmmMMDDDDDDDDDDDMMmmmmmmmmmmmmDDDDK',
        '.....................KmmmMMMMMMMMMMMMMMMMMMMMKKKKKKKDDDDK',
        '.....................KmmmMMMMMMMMMMMMMMMMMMMMK......KKKK',
        '.....................KmmmmmmmmmmmmmmmmmmmmmmmK',
        '.....................KmmmmmmmmmmmmmmmmmmmmmmmK',
        '.....................KmmmmmmmmmmmmmmmmmmmmmmmK',
        '......................KKKDDDDDDKKKKDDDDDDKKKK',
        '........................KDDDDDDK..KDDDDDDK',
        '........................KDDDDDDK..KDDDDDDK',
        '........................KDDDDDDK..KDDDDDDK',
        '........................KDDDDDDK..KDDDDDDK',
        '........................KDDDDDDK..KDDDDDDK',
        '.......................KKDDDDDDKKKKDDDDDDKK',
        '......................KGGGGGGGGGGGGGGGGGGGGK',
        '......................KGGGGGGGGGGGGGGGGGGGGK',
        '......................KGGGGGGGGGGGGGGGGGGGGK',
        '......................KGmGmGmGmGGGmGmGmGmGGK',
        '......................KGGGGGGGGGGGGGGGGGGGGK',
        '......................KGGGGGGGGGGGGGGGGGGGGK',
        '.......................KKKKKKKKKKKKKKKKKKKK',
    ],
    attack: {
        28: '.................KKKKKmmmMMMDRRRRRRRRRRRRRRRRKKKKK',
        29: '.....................KmmmMMMDRRRRRRRRRWWWWRRRK',
        30: '.....................KmmmMMMDRRRRRRRRRWWWWRRRK',
        31: '.....................KmmmMMMDRRRRRRRRRWWWWRRRK',
        32: '..................KKKKmmmMMMDyyyyyyyyyyyyyyyyK................K',
        33: '.................KmmmmmmmMMMDDDDDDDDDDDDDDDDDK...............KYK',
        34: '.................KmmmmmmmMMMMMMMMMMMMMMMMMMMMK......KKKKK.KKKKK',
        35: '.................KmmmmmmmMSSDDSSDDSSDDSSDDSMMKKKKKKKDDDDDKYYYYK',
        36: '.................KmmmmmmmMMMMMMMMMMMMMMMMMMMMMMMMMMMDDDDDKYWWWWK',
        37: '.................KmmmmmmmMMDDDDDDDDDDDMMMMMMMMMMMMMMDDDDGGYWWWWK',
        38: '.................KmmmmmmmMMDDDDDDDDDDDMMmmmmmmmmmmmmDDDDGGYWWWWY',
        39: '.................KmmmmmmmMMDDVDODVDRDDMMmmmmmmmmmmmmDDDDGGYWWWWK',
        40: '.................KmmmmmmmMMDDDDDDDDDDDMMmmmmmmmmmmmmDDDDDKYWWWWK',
        41: '.................KmmmmmmmMMDDGGGGGGGDDMMmmmmmmmmmmmmDDDDDKYYYYK',
        42: '..................KKKKmmmMMDDDDDDDDDDDMMmmmmmmmmmmmmDDDDK.KKKKK',
        43: '.....................KmmmMMMMMMMMMMMMMMMMMMMMKKKKKKKDDDDK....KYK',
        44: '.....................KmmmMMMMMMMMMMMMMMMMMMMMK......KKKK......K',
    },
};
characterArt.sentinel = makePixelArt('sentinel');

// --- Tipos de inimigo ---
// hp, damage: valores da sala 1 (as salas seguintes multiplicam); speed: pixels por passo (o lutador anda 3,4);
// reach: alcance do golpe (da borda); windup: preparação antes de bater/atirar; cooldown: entre um ataque e outro.
const ENEMY_TYPES = {
    zombie: {
        name: 'Zumbi', hp: 95, damage: 9, speed: 1.9, radius: 14, height: 58,
        reach: 24, windup: 22, cooldown: 55, push: 3,
    },
    minirobot: {
        name: 'Mini-Robô', hp: 70, damage: 10, speed: 2.2, radius: 14, height: 48,
        windup: 26, cooldown: 95, shotSpeed: 6, near: 170, far: 300,
    },
};
const ENEMY_SPAWN_TIME = 14; // passos subindo do chão (ainda não leva dano)

// Inimigo comum: um "lutador" do time 1, leve (sem golpes, energia nem defesa). Por ser um Fighter, todos os golpes,
// tiros, ultimates e efeitos dos 28 lutadores funcionam nele sem mudar nada.
class DistrictEnemy extends Fighter {
    constructor(kind, x, y, scale) {
        const type = ENEMY_TYPES[kind] || ELITE_TYPES[kind];
        super(x, y, type.name, kind, 1, 'ai');
        this.isMob = true;
        this.type = type;
        this.radius = type.radius;
        this.height = type.height;
        this.maxHealth = Math.round(type.hp * scale.hp);
        this.health = this.maxHealth;
        this.damage = Math.round(type.damage * scale.damage);
        this.speed = type.speed * (0.9 + Math.random() * 0.2);
        this.energy = 0;
        this.maxEnergy = 1;
        this.mobState = 'chase';   // chase, windup, recover
        this.mobTimer = 0;
        this.mobCooldown = Math.floor(Math.random() * type.cooldown); // não atacam todos juntos
        this.spawnTimer = ENEMY_SPAWN_TIME;
        this.strafeSign = Math.random() < 0.5 ? 1 : -1;
    }

    takeDamage(damage, effect = {}, attacker = null) {
        if (this.spawnTimer > 0) return true; // ainda saindo do chão
        return super.takeDamage(damage, effect, attacker);
    }

    // Alvo: o jogador vivo mais perto
    pickTarget() {
        let best = null, bestD = Infinity;
        for (const f of fighters) {
            if (!alive(f) || f.team === this.team || f.isInsideOpponent) continue;
            const d = distance(this, f);
            if (d < bestD) { best = f; bestD = d; }
        }
        return best;
    }

    update() {
        const target = this.preUpdate();
        if (!target) return;
        this.think(target, directionTo(this, target), distance(this, target));
    }

    // Parte comum a todo inimigo: empurrões, efeitos, atordoamento e o alvo. Devolve o alvo, ou null se não age agora.
    preUpdate() {
        if (this.hitFlash > 0) this.hitFlash--;
        if (this.spawnTimer > 0) { this.spawnTimer--; return null; }
        if (this.heldBy && (!alive(this.heldBy) || this.heldBy.dunkTarget !== this)) { this.heldBy = null; this.heldSpin = 0; }
        if (this.heldBy) return null; // agarrado pelo Coleone
        // Altura (tornado do Kaze, chutes para cima)
        if (this.z > 0 || this.vz !== 0) {
            this.vz -= 0.7;
            this.z += this.vz;
            if (this.z <= 0) { this.z = 0; this.vz = 0; }
        }
        // Empurrões
        this.x += this.kbx;
        this.y += this.kby;
        this.kbx *= 0.82;
        this.kby *= 0.82;
        this.moveX = 0;
        this.moveY = 0;
        if (this.slowTimer > 0) this.slowTimer--;
        this.handleStatusEffects();
        if (this.isAttacking) this.attackAge++;
        if (this.isParalyzed) {
            if (--this.paralysisTimer <= 0) this.isParalyzed = false;
            this.cancelAttack();
            return null;
        }
        if (this.mobCooldown > 0) this.mobCooldown--;

        const target = this.target = this.pickTarget();
        if (!target) { this.cancelAttack(); return null; }
        const dir = directionTo(this, target);
        if (Math.abs(dir.x) > 0.05 && this.mobState !== 'windup') this.facing = dir.x > 0 ? 1 : -1;
        this.aim = dir;
        return target;
    }

    // Golpe comum (preparação, golpe e recuperação) e, fora dele, o jeito de andar de cada tipo
    think(target, dir, d) {
        if (this.mobState === 'windup') {
            this.attackWindup = this.mobTimer; // o desenho puxa o corpo para trás enquanto prepara
            if (--this.mobTimer <= 0) this.strike(target);
            return;
        }
        if (this.mobState === 'recover') {
            if (--this.mobTimer <= 0) { this.mobState = 'chase'; this.isAttacking = false; }
            return;
        }
        if (this.type.reach) this.thinkZombie(target, dir, d); // quem tem alcance de golpe bate de perto
        else this.thinkRobot(target, dir, d);
    }

    // Zumbi: vai reto no jogador; perto, prepara e bate
    thinkZombie(target, dir, d) {
        if (d <= this.type.reach + this.radius + target.radius && this.mobCooldown <= 0) {
            this.startWindup();
            return;
        }
        this.walk(dir, 1);
    }

    // Mini-Robô: fica a uma distância média, anda de lado e atira
    thinkRobot(target, dir, d) {
        if (d <= this.type.far + 40 && this.mobCooldown <= 0) {
            this.startWindup();
            return;
        }
        if (d > this.type.far) this.walk(dir, 1);
        else if (d < this.type.near) this.walk({ x: -dir.x, y: -dir.y }, 0.9);
        else {
            if (Math.random() < 0.01) this.strafeSign *= -1;
            this.walk({ x: -dir.y * this.strafeSign, y: dir.x * this.strafeSign }, 0.6);
        }
    }

    walk(dir, k) {
        const speed = this.speed * k * (this.slowTimer > 0 ? 0.5 : 1);
        this.moveX = dir.x * speed;
        this.moveY = dir.y * speed;
        this.x += this.moveX;
        this.y += this.moveY;
        const before = this.walkFrame;
        this.walkPhase += speed * 0.045;
        this.walkFrame = Math.floor(this.walkPhase) % 4;
        if (this.walkFrame !== before && this.walkFrame % 2 === 0 && Math.random() < 0.3) spawnStepDust(this);
    }

    startWindup() {
        this.mobState = 'windup';
        this.mobTimer = this.type.windup;
        this.isAttacking = true;
        this.attackType = 'punch';
        this.attackAge = 0;
        this.attackWindup = this.mobTimer;
        this.walkFrame = null;
    }

    strike(target) {
        this.attackWindup = 0;
        this.attackAge = 2; // o desenho passa para o quadro de golpe
        this.mobState = 'recover';
        this.mobTimer = 16;
        this.mobCooldown = this.type.cooldown * (0.85 + Math.random() * 0.3);
        // Quem dá bote (gato capanga) pula para a frente junto com o golpe
        if (this.type.lunge && alive(target)) {
            const ld = directionTo(this, target);
            this.kbx += ld.x * this.type.lunge;
            this.kby += ld.y * this.type.lunge;
        }
        if (this.type.reach) {
            // Mordida/tapa: acerta se o jogador ainda estiver no alcance (dá para escapar na preparação)
            if (alive(target) && distance(this, target) <= this.type.reach + this.radius + target.radius + 8) {
                const defended = target.takeDamage(this.damage, {}, this);
                if (!defended) { target.push(directionTo(this, target), this.type.push); this.onHitPlayer(this.damage); }
            }
            sfx.play('swing');
        } else {
            projectiles.push(new Projectile(this, 'robot_shot', this.damage, directionTo(this, target), this.type.shotSpeed));
            sfx.play('gear_shot');
        }
    }

    onHitPlayer() {} // elite Vampiro cura aqui

    cancelAttack() {
        if (this.mobState === 'windup') this.mobCooldown = 20;
        this.mobState = 'chase';
        this.isAttacking = false;
        this.attackWindup = 0;
    }

    // Saindo do chão: só a metade de cima aparece, subindo
    draw() {
        if (this.spawnTimer > 0 && !this.isDead) {
            const k = 1 - this.spawnTimer / ENEMY_SPAWN_TIME;
            ctx.save();
            ctx.beginPath();
            ctx.rect(this.x - 40, this.y - 200, 80, 200);
            ctx.clip();
            const z = this.z;
            this.z = -(1 - k) * this.height;
            super.draw();
            this.z = z;
            ctx.restore();
            return;
        }
        super.draw();
    }
}

// =====================================================================
// Elites: os inimigos grandes das salas de elite
// =====================================================================
// Cada estilo de sala tem o seu: na Praça Neon (a rua) a Abominação, um zumbi gigante costurado; no Telhado a
// Sentinela, o robô de segurança do prédio. Todo golpe forte deles é avisado no chão antes de acertar.
// Base de vida/dano da sala 1; a sala multiplica (e mais jogadores, mais vida).
const ELITE_TYPES = {
    abomination: {
        name: 'Abominação', hp: 950, damage: 16, speed: 1.5, radius: 28, height: 116,
        reach: 40, windup: 26, cooldown: 70, push: 6,
    },
    sentinel: {
        name: 'Sentinela', hp: 800, damage: 12, speed: 1.6, radius: 26, height: 100,
        windup: 30, cooldown: 85, shotSpeed: 7, near: 210, far: 340,
    },
};
const ELITE_BY_STYLE = { plaza: 'abomination', rooftop: 'sentinel' };
// Modificadores sorteados (1, ou 2 a partir do andar 3)
const ELITE_MODIFIERS = {
    armored: { name: 'BLINDADO', color: '#9aa4b8', desc: 'leva 30% menos dano até a armadura quebrar' },
    fast: { name: 'VELOZ', color: '#3ff6ff', desc: 'anda e ataca mais rápido' },
    explosive: { name: 'EXPLOSIVO', color: '#ff8a2a', desc: 'explode ao cair' },
    vampire: { name: 'VAMPIRO', color: '#ff3b6b', desc: 'cura a cada golpe que acerta' },
};
// Golpes (passos e números)
const SLAM_WARN = 50, SLAM_RADIUS = 120, SLAM_DAMAGE = 28;
const CHARGE_WARN = 45, CHARGE_SPEED = 13, CHARGE_LENGTH = 1600, CHARGE_DAMAGE = 26, CHARGE_STUN = 120; // corre até bater (o comprimento é só um limite)
const VOMIT_WARN = 40;
const LASER_WARN = 50, LASER_TIME = 90, LASER_LENGTH = 700, LASER_TICK = 6, LASER_DAMAGE = 5;
const MISSILE_COUNT = 5, MISSILE_WARN = 55, MISSILE_GAP = 14, MISSILE_RADIUS = 62, MISSILE_DAMAGE = 22;
const SHIELD_TIME = 200;

// Quanto falta, numa direção, até a parede da sala (para o aviso da investida)
function chargeReach(x, y, dir) {
    let t = Infinity;
    if (dir.x > 0) t = Math.min(t, (arena.right - x) / dir.x);
    if (dir.x < 0) t = Math.min(t, (arena.left - x) / dir.x);
    if (dir.y > 0) t = Math.min(t, (arena.bottom - y) / dir.y);
    if (dir.y < 0) t = Math.min(t, (arena.top - y) / dir.y);
    return Math.max(0, Math.min(CHARGE_LENGTH, t));
}

class EliteEnemy extends DistrictEnemy {
    constructor(kind, x, y, scale, mods, humans) {
        super(kind, x, y, scale);
        this.isElite = true;
        this.mods = mods;
        this.maxHealth = Math.round(this.type.hp * scale.hp * (1 + 0.5 * (humans - 1)));
        this.health = this.maxHealth;
        this.speed = this.type.speed * (mods.includes('fast') ? 1.35 : 1);
        this.cdMul = mods.includes('fast') ? 0.75 : 1;
        this.armor = mods.includes('armored') ? this.maxHealth * 0.25 : 0;
        this.skill = null;      // golpe especial em andamento: { kind, t, ... }
        this.skillCd = 90;      // espera antes do primeiro golpe especial
        this.shieldTimer = 0;
        this.blockText = 0;
        this.spawnTimer = 30;
    }

    get chestY() { return this.y - this.z - this.height * 0.5; }

    // Pesado: empurrões quase não o tiram do lugar (e nada o move no meio da investida)
    push(direction, force) {
        if (this.skill && this.skill.kind === 'charge') return;
        super.push(direction, force * 0.25);
    }

    takeDamage(damage, effect = {}, attacker = null) {
        if (this.spawnTimer > 0) return true;
        // Escudo da Sentinela: segura o que vem da frente
        if (this.shieldTimer > 0 && attacker) {
            const toward = directionTo(this, attacker);
            if (toward.x * this.aim.x + toward.y * this.aim.y > 0.2) {
                if (this.blockText <= 0) { floatingTexts.push(new FloatingText(this.x, this.y - this.height - 10, 'BLOQUEADO', '#ffb347')); this.blockText = 30; }
                sfx.play('block');
                return true;
            }
        }
        // Blindado: 30% menos dano até a armadura (um quarto da vida) acabar
        if (this.armor > 0) {
            damage *= 0.7;
            this.armor -= damage;
            if (this.armor <= 0) {
                floatingTexts.push(new FloatingText(this.x, this.y - this.height - 10, 'ARMADURA QUEBROU', '#9aa4b8'));
                sfx.play('defense_break');
            }
        }
        return super.takeDamage(damage, effect, attacker);
    }

    // Golpe da elite num jogador: dano, empurrão e, se for Vampiro, cura
    hitPlayer(target, damage, pushDir, pushForce) {
        if (!alive(target)) return;
        const defended = target.takeDamage(Math.round(damage), { sound: 'hit_heavy' }, this);
        if (defended) return;
        if (pushDir) target.push(pushDir, pushForce);
        this.onHitPlayer(damage);
    }

    onHitPlayer(damage) {
        if (this.mods.includes('vampire')) this.health = Math.min(this.maxHealth, this.health + damage * 0.3);
    }

    playersNear(x, y, r) {
        return fighters.filter(f => !f.isMob && alive(f) && Math.hypot(f.x - x, f.y - y) < r + f.radius);
    }

    update() {
        if (this.blockText > 0) this.blockText--;
        if (this.shieldTimer > 0) this.shieldTimer--;
        const target = this.preUpdate();
        if (!target) { if (this.skill && this.skill.kind !== 'stunned') this.skill = null; return; }
        if (this.skill) { this.runSkill(target); return; }
        if (this.skillCd > 0) this.skillCd--;
        const d = distance(this, target);
        if (this.skillCd <= 0 && this.mobState === 'chase' && this.startSkill(target, d)) return;
        this.think(target, directionTo(this, target), d);
    }

    // Escolhe o golpe especial conforme a distância e a vida
    startSkill(target, d) {
        const low = this.health < this.maxHealth * 0.4;
        let kind = null;
        // Brutamontes (Abominação e as elites de tema que batem de perto): pancada no chão perto, investida longe
        if (this.characterType === 'abomination' || this.type.brute) {
            if (low && Math.random() < 0.35 && this.characterType === 'abomination') kind = 'vomit';
            else if (d > 200) kind = Math.random() < 0.7 ? 'chargeWarn' : null;
            else if (d < 180) kind = 'slam';
        } else {
            const options = ['missiles', 'laserWarn'];
            if (this.shieldTimer <= 0) options.push('shield');
            kind = options[Math.floor(Math.random() * options.length)];
        }
        if (!kind) { this.skillCd = 30; return false; }
        this.walkFrame = null;
        this.moveX = 0; this.moveY = 0;
        if (kind === 'slam') this.skill = { kind, t: SLAM_WARN };
        else if (kind === 'chargeWarn') this.skill = { kind, t: CHARGE_WARN, dir: directionTo(this, target) };
        else if (kind === 'vomit') this.skill = { kind, t: VOMIT_WARN, at: { x: target.x, y: target.y } };
        else if (kind === 'laserWarn') {
            const sweep = Math.random() < 0.5 ? 1 : -1;
            const toTarget = Math.atan2(target.y - this.y, target.x - this.x);
            this.skill = { kind, t: LASER_WARN, sweep, angle: toTarget - sweep * Math.PI / 2 };
        } else if (kind === 'missiles') {
            const marks = [];
            for (let i = 0; i < MISSILE_COUNT; i++) {
                const p = fighters.filter(f => !f.isMob && alive(f))[i % Math.max(1, fighters.filter(f => !f.isMob && alive(f)).length)] || target;
                marks.push({ x: p.x + (Math.random() - 0.5) * 220, y: p.y + (Math.random() - 0.5) * 140 });
            }
            marks.forEach((m, i) => addEliteBlast(m.x, m.y, MISSILE_RADIUS, MISSILE_WARN + i * MISSILE_GAP, MISSILE_DAMAGE * this.damageScale(), this, '#ff8a2a'));
            sfx.play('gear_shot');
            this.skillCd = 220 * this.cdMul;
            return true;
        } else if (kind === 'shield') {
            this.shieldTimer = SHIELD_TIME;
            floatingTexts.push(new FloatingText(this.x, this.y - this.height - 10, 'ESCUDO!', '#ffb347'));
            sfx.play('matri_shield');
            this.skillCd = 120 * this.cdMul;
            return true;
        }
        return true;
    }

    damageScale() { return this.damage / this.type.damage; }

    runSkill(target) {
        const s = this.skill;
        s.t--;
        if (s.kind === 'slam') {
            this.attackWindup = s.t; // puxa o corpo para trás enquanto o círculo enche
            this.isAttacking = true; this.attackType = 'strong_punch';
            if (s.t > 0) return;
            for (const p of this.playersNear(this.x, this.y, SLAM_RADIUS)) this.hitPlayer(p, SLAM_DAMAGE * this.damageScale(), directionTo(this, p), 9);
            screenShake = Math.max(screenShake, 10);
            sfx.play('boss_slam');
            for (let i = 0; i < 24; i++) {
                const a = (i / 24) * Math.PI * 2;
                particles.push(new Particle(this.x + Math.cos(a) * 30, this.y + Math.sin(a) * 12, '#9c8fb0', 0, { x: Math.cos(a) * 5, y: Math.sin(a) * 2 }));
            }
            this.endSkill(170);
        } else if (s.kind === 'chargeWarn') {
            s.dir = directionTo(this, target); // mira até o último instante
            this.facing = s.dir.x >= 0 ? 1 : -1;
            if (s.t > 0) return;
            this.skill = { kind: 'charge', dir: s.dir, left: CHARGE_LENGTH, hit: new Set() };
            sfx.play('boss_roar');
        } else if (s.kind === 'charge') {
            this.x += s.dir.x * CHARGE_SPEED;
            this.y += s.dir.y * CHARGE_SPEED;
            s.left -= CHARGE_SPEED;
            this.moveX = s.dir.x * CHARGE_SPEED; this.moveY = s.dir.y * CHARGE_SPEED;
            this.walkPhase += 0.5; this.walkFrame = Math.floor(this.walkPhase) % 4;
            for (const p of this.playersNear(this.x, this.y, this.radius + 6)) {
                if (s.hit.has(p)) continue;
                s.hit.add(p);
                this.hitPlayer(p, CHARGE_DAMAGE * this.damageScale(), { x: -s.dir.y, y: s.dir.x }, 10);
            }
            // Bateu na parede ou num obstáculo: fica atordoada (a hora de bater sem medo)
            const wall = this.x <= arena.left + 2 || this.x >= arena.right - 2 || this.y <= arena.top + 2 || this.y >= arena.bottom - 2;
            const block = obstacles.some(o => circleHitsObstacle(this.x, this.y, this.radius, o));
            if (wall || block) {
                this.skill = { kind: 'stunned', t: CHARGE_STUN };
                screenShake = Math.max(screenShake, 9);
                sfx.play('boss_slam');
                floatingTexts.push(new FloatingText(this.x, this.y - this.height - 10, 'ATORDOADA!', '#ffe34a'));
            } else if (s.left <= 0) this.endSkill(140);
        } else if (s.kind === 'stunned') {
            this.moveX = 0; this.moveY = 0; this.walkFrame = null;
            if (s.t <= 0) this.endSkill(120);
        } else if (s.kind === 'vomit') {
            if (s.t > 0) return;
            addToxicPool(s.at.x, s.at.y);
            sfx.play('boss_fire');
            this.endSkill(260);
        } else if (s.kind === 'laserWarn') {
            if (s.t > 0) return;
            this.skill = { kind: 'laser', t: LASER_TIME, sweep: s.sweep, angle: s.angle, start: s.angle };
            sfx.play('matri_laser');
        } else if (s.kind === 'laser') {
            s.angle = s.start + s.sweep * Math.PI * (1 - s.t / LASER_TIME);
            const dx = Math.cos(s.angle), dy = Math.sin(s.angle);
            this.facing = dx >= 0 ? 1 : -1;
            if (s.t % LASER_TICK === 0) {
                for (const p of fighters) {
                    if (p.isMob || !alive(p)) continue;
                    const rx = p.x - this.x, ry = p.y - this.y;
                    const along = rx * dx + ry * dy;
                    if (along < 0 || along > LASER_LENGTH) continue;
                    if (Math.abs(-rx * dy + ry * dx) < p.radius + 8) this.hitPlayer(p, LASER_DAMAGE * this.damageScale(), null, 0);
                }
            }
            if (s.t <= 0) this.endSkill(200);
        }
    }

    endSkill(cooldown) {
        this.skill = null;
        this.skillCd = cooldown * this.cdMul;
        this.isAttacking = false;
        this.attackWindup = 0;
        this.mobState = 'chase';
    }

    // Avisos no chão (desenhados antes dos lutadores)
    drawWarnings() {
        const s = this.skill;
        if (!s || this.isDead) return;
        ctx.save();
        if (s.kind === 'slam') {
            const k = 1 - s.t / SLAM_WARN;
            ctx.fillStyle = 'rgba(255, 40, 60, 0.12)';
            ctx.strokeStyle = 'rgba(255, 59, 107, 0.8)';
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.ellipse(this.x, this.y, SLAM_RADIUS, SLAM_RADIUS * 0.45, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = 'rgba(255, 59, 107, 0.35)';
            ctx.beginPath(); ctx.ellipse(this.x, this.y, SLAM_RADIUS * k, SLAM_RADIUS * 0.45 * k, 0, 0, Math.PI * 2); ctx.fill();
        } else if (s.kind === 'chargeWarn') {
            const len = chargeReach(this.x, this.y, s.dir), w = this.radius * 2 + 12; // o aviso vai até a parede
            const k = 1 - s.t / CHARGE_WARN;
            ctx.translate(this.x, this.y);
            ctx.rotate(Math.atan2(s.dir.y, s.dir.x));
            ctx.fillStyle = 'rgba(255, 40, 60, 0.12)';
            ctx.fillRect(0, -w / 2, len, w);
            ctx.fillStyle = 'rgba(255, 59, 107, 0.35)';
            ctx.fillRect(0, -w / 2, len * k, w);
            ctx.strokeStyle = 'rgba(255, 59, 107, 0.8)';
            ctx.lineWidth = 2;
            ctx.strokeRect(0, -w / 2, len, w);
        } else if (s.kind === 'vomit') {
            const k = 1 - s.t / VOMIT_WARN;
            ctx.strokeStyle = 'rgba(140, 255, 90, 0.8)';
            ctx.fillStyle = `rgba(140, 255, 90, ${0.1 + 0.2 * k})`;
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.ellipse(s.at.x, s.at.y, TOXIC_RADIUS, TOXIC_RADIUS * 0.45, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        } else if (s.kind === 'laserWarn' || s.kind === 'laser') {
            const angles = s.kind === 'laser' ? [s.angle] : [s.angle];
            for (const a of angles) {
                const x2 = this.x + Math.cos(a) * LASER_LENGTH, y2 = this.y + Math.sin(a) * LASER_LENGTH;
                if (s.kind === 'laserWarn') {
                    ctx.strokeStyle = `rgba(255, 59, 107, ${0.4 + 0.4 * Math.sin(s.t * 0.5)})`;
                    ctx.lineWidth = 2;
                    ctx.setLineDash([10, 8]);
                    ctx.beginPath(); ctx.moveTo(this.x, this.y); ctx.lineTo(x2, y2); ctx.stroke();
                    ctx.setLineDash([]);
                    // o arco que o laser vai varrer
                    ctx.strokeStyle = 'rgba(255, 59, 107, 0.25)';
                    ctx.beginPath(); ctx.arc(this.x, this.y, 90, a, a + s.sweep * Math.PI, s.sweep < 0); ctx.stroke();
                } else {
                    ctx.strokeStyle = 'rgba(255, 140, 60, 0.35)';
                    ctx.lineWidth = 18;
                    ctx.beginPath(); ctx.moveTo(this.x, this.y - 40); ctx.lineTo(x2, y2 - 40); ctx.stroke();
                    ctx.strokeStyle = '#fff1c0';
                    ctx.lineWidth = 4;
                    ctx.beginPath(); ctx.moveTo(this.x, this.y - 40); ctx.lineTo(x2, y2 - 40); ctx.stroke();
                    ctx.strokeStyle = 'rgba(255, 59, 107, 0.5)';
                    ctx.lineWidth = 2;
                    ctx.beginPath(); ctx.moveTo(this.x, this.y); ctx.lineTo(x2, y2); ctx.stroke();
                }
            }
        }
        ctx.restore();
    }

    draw() {
        // Escudo da Sentinela: arco laranja na frente
        if (this.shieldTimer > 0 && !this.isDead) {
            const a = Math.atan2(this.aim.y, this.aim.x);
            ctx.save();
            ctx.strokeStyle = `rgba(255, 179, 71, ${0.5 + 0.3 * Math.sin(this.shieldTimer * 0.3)})`;
            ctx.lineWidth = 5;
            ctx.beginPath(); ctx.ellipse(this.x, this.chestY, 48, 58, 0, a - 1.1, a + 1.1); ctx.stroke();
            ctx.restore();
        }
        if (this.skill && this.skill.kind === 'stunned' && !this.isDead) {
            ctx.font = '20px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('💫', this.x, this.y - this.height - 14);
        }
        super.draw();
    }
}
