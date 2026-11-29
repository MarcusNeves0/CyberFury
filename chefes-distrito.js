// --- Distrito Zero: chefes dos mundos e os inimigos comuns deles ---
// Viúva Neon (aranha gigante, Mundo das Teias) e Gatuno (gato ladrão, Casa do Gato), mais o Filhote de aranha e o
// Gato capanga. Os chefes ficam na sala final do mundo deles (distrito.js) e usam a base das elites (inimigos.js).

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
// --- Viúva Neon (inimigo do Distrito Zero) ---
// Chefe do Mundo das Teias: aranha gigante roxo-escura com ampulheta neon, oito patas e olhos vermelhos.
pixelCharacters.neonwidow = {
    size: 64,
    legStart: 46,
    palette: {
        K: OUTLINE, B: '#3e2658', b: '#64408c', L: '#4a3068', l: '#7050a0', C: '#3ff6ff', P: '#ff4dff', E: '#ff3b3b', e: '#ffb0a0', F: '#d8e0ea', J: '#3ff6ff',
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
        '..................KKKKKKKK',
        '...............KKKBBBBBBBBKKK',
        '.............KKBBBBBBBBBBBBBBKK',
        '...........KKBBBBBBBBBBBBBBBBBBKK',
        '..........KBBBBbbbbbbbbBBBBBBBBBBK',
        '.........KBBBbbbbbbbbbbbbBBBBBBBBBK',
        '........KBBBbbbbbbbbbbbbbbBBBBBBBBBK...................KK',
        '.......KBBBbbbbbbbbbbbbbbbbBBBBBBBBBK.................KllK',
        '.......KBBbbbbbbbbbbbbbbbbbbBBBBBBBBK................KllllK',
        '......KBBBbbbbbbbbbbbbCbbbbbBBBBBBBBBK...............KllJlK',
        '......KBBBbbbbbbbbbbbCbCbbbbBBBBBBBBBK..............KlllllK',
        '......KBBBbbbbbbbbbbCbbbCbbbBBBBBBBBBK.KKKKKKKK....KllllllK',
        '.....KBBBBBbbbbbbbbCbbbbbCbBBBBBBBBBBBKBBBBBBBBKKKKKlllKlllK',
        '.....KBBBBBBbbbbbbCbbCCCbllBBBBBBBBBBBBBBBBBBBBBBBBllllKlllK',
        '.....KBBBBBBBbbbbbbbbCCCllllBBBBBBBBBBBbbbbbbBBBBBllllBEBllK',
        '.....KBBBBBBBBBbbbPbbCCCllJlBBBBBBBBBbbllbbbbbBBBllllllBBlllK',
        '.....KBBBBBBBBBBBBBPBBBBBllllBBBBBBBbbllllbbbbBBBlllllllBBllK',
        '.....KBBBBBBBBBBBBBBPBBBlllllBBBBBBBbbllJlbbbBBBllllllJlEBlllK',
        '......KBBBBBBBBBBBBBBPBPllllllBBBBBBbbllllbbbBBlllllllllBBlllK',
        '......KBBBBBBBBBBBBBBBPBllllllBBBBBBbbllllbbbBBlllllllllBBBllK',
        '......KBBBBBBBBBBBBBBBBBllBllllBBBBBBbllllbbbBllllllBBllBEBlllK',
        '.......KBBBBBBBBBBBBBBBBllBllllBBBBBBBllllbbbllllllBBBllBBKKllK',
        '......KLBBBBBBBBBBBBBBBBllBBllllBBBBBBllllBBllllllBBBBllBBKKlllK',
        '......KLLBBBBBBBBBBBBBBBllBBllllBBBBBBllllBlllllBBBFFBlllK.KlllK',
        '......KLLKBBBBBBBBBBBBBlllBBBllBBBBBBBlllllllllBBBBFFBlllK..KllK',
        '......KLLKCBBBCBBBCBBBClllCBBBCBBBBBBBllllllllBBBBBFFKKllK..Klll',
        '.....KLLLKKKKBBBBBBBBBBlllBBBBBLLKBBBBBllBBllBBBBBBBFKKllFK..Kll',
        '.....KLLLK...KKBBBBBBBBllBBBBKKLLKKBBBBllBBBBBBBBBBKFFKlllFK.Kll',
        '.....KLLK......KLLBBBBBllBKKK.KLLK.KKBBllBBBBBBBBKKKFFKlllFK..KK',
        '.....KLLK.....KLLLKKKKKllK....KLLK...KKllBBBBBBLLK.KFFKKllK',
        '....KLLLK.....KLLK....KllK....KLLK....KllKKKKKKLLK..KK.KllK',
        '....KLLLK.....KLLK....KllK....KLLK....KllK....KLLK.....KllK',
        '....KLLK......KLLK...KlllK...KLLLK....KllK....KLLLK....KlllK',
        '....KLLK......KLLK...KlllK...KLLK.....KllK.....KLLK....KlllK',
        '...KLLLK.....KLLLK...KlllK...KLLK.....KllK.....KLLK.....KllK',
        '...KLLLK.....KLLLK...KllK....KLLK.....KllK.....KLLK.....KllK',
        '...KLLK......KLLK....KllK....KLLK.....KllK.....KLLK.....KlllK',
        '...KLLK......KLLK....KllK....KLLK.....KllK.....KLLK.....KlllK',
        '..KLLLK......KLLK....KllK....KLLK.....KllK.....KLLK......KllK',
        '..KLLLK......KLLK...KlllK...KLLLK.....KllK.....KLLLK.....KllK',
        '..KLLK......KLLLK...KlllK...KLLLK.....KllK.....KLLLK.....KllK',
        '..KLLK......KLLK....KlllK...KLLK......KllK......KLLK.....KlllK',
        '...KK.......KLLK....KllK....KLLK......KllK......KLLK.....KlllK',
        '............KLLK....KllK....KLLK......KllK......KLLK......KllK',
        '.............KK.....KllK....KLLK......KllK......KLLK......KllK',
        '.....................KK......KK........KK........KK........KK',
    ],
    attack: {
        9: '.......................................................KK',
        10: '......................................................KllK',
        11: '.....................................................KllllK',
        12: '.....................................................KllJlK',
        13: '.....................................................KllllK',
        14: '....................................................KlllllK',
        15: '....................................................KllllllK',
        16: '....................................................KllllllK',
        17: '..................KKKKKKKK.........................KllllKllK',
        18: '...............KKKBBBBBBBBKKK......................KlllKKlllK',
        19: '.............KKBBBBBBBBBBBBBBKK....................KlllK.KllK',
        20: '...........KKBBBBBBBBBBBBBBBBBBKK.................KllllK.KlllK',
        21: '..........KBBBBbbbbbbbbBBBBBBBBBBK................KlllK..KlllK',
        22: '.........KBBBbbbbbbbbbbbbBBBBBBBBBK...............KlllK...KllK',
        23: '........KBBBbbbbbbbbbbbbbbBBBBBBBBBK.............KllllK...KlllK',
        24: '.......KBBBbbbbbbbbbbbbbbbbBBBBBBBBBK............KlllK.....KllK',
        25: '.......KBBbbbbbbbbbbbbbbbbbbBBBBBBBBK...........KllllK.....KlllK',
        26: '......KBBBbbbbbbbbbbbbCbbbbbBBBBBBBBBK..........KllllK.....KlllK',
        27: '......KBBBbbbbbbbbbbbCbCbbbbBBBBBBBBBK..........KlllK.......KllK',
        28: '......KBBBbbbbbbbbbbCbbbCbbbBBBBBBBBBK.KKKKKKKKKllllK.......Klll',
        29: '.....KBBBBBbbbbbbbbCbbbbbCbBBBBBBBBBBBKBBBBBBBBKlllKKKK......Kll',
        30: '.....KBBBBBBbbbbbbCbbCCCbllBBBBBBBBBBBBBBBBBBBBBlllBBBBKK....Kll',
        31: '.....KBBBBBBBbbbbbbbbCCCllllBBBBBBBBBBBbbbbbbBBllllBEBBEBK....KK',
        32: '.....KBBBBBBBBBbbbPbbCCCllJlBBBBBBBBBbbllbbbbbBlllBBBllBBBK',
        33: '.....KBBBBBBBBBBBBBPBBBBBllllBBBBBBBbbllllbbbbBlllBBllllBBK',
        34: '.....KBBBBBBBBBBBBBBPBBBlllllBBBBBBBbbllJlbbbBllllBlllJlEBBK',
        35: '......KBBBBBBBBBBBBBBPBPllllllBBBBBBbbllllbbbBlllBllllllBBBK',
        36: '......KBBBBBBBBBBBBBBBPBllllllBBBBBBbbllllbbbBllllllllllBBBK',
        37: '......KBBBBBBBBBBBBBBBBBllBllllBBBBBBbllllbbblllllllBBllBEBK',
        38: '.......KBBBBBBBBBBBBBBBBllBllllBBBBBBBllllbbbllllllBBBllBBK',
        39: '......KLBBBBBBBBBBBBBBBBllBBllllBBBBBBllllBBllllllBBBBllBBK',
        40: '......KLLBBBBBBBBBBBBBBBllBBllllBBBBBBllllBlllllBBBFFBlllK',
        41: '......KLLKBBBBBBBBBBBBBlllBBBllBBBBBBBlllllllllBBBBFFBlllK',
        42: '......KLLKCBBBCBBBCBBBClllCBBBCBBBBBBBllllllllBBBBBFFKKllK',
        43: '.....KLLLKKKKBBBBBBBBBBlllBBBBBLLKBBBBBllBBllBBBBBBBFKKllK',
        44: '.....KLLLK...KKBBBBBBBBllBBBBKKLLKKBBBBllBBBBBBBBBBKFKKlllK',
        45: '.....KLLK......KLLBBBBBllBKKK.KLLK.KKBBllBBBBBBBBKKKFKKlllK',
        46: '.....KLLK.....KLLLKKKKKllK....KLLK...KKllBBBBBBLLK.KFK.KllK',
        47: '....KLLLK.....KLLK....KllK....KLLK....KllKKKKKKLLK.KFFKKllFK',
        48: '....KLLLK.....KLLK....KllK....KLLK....KllK....KLLK.KFFKKllFK',
        49: '....KLLK......KLLK...KlllK...KLLLK....KllK....KLLLKKFFKKlllK',
        50: '....KLLK......KLLK...KlllK...KLLK.....KllK.....KLLK.KK.KlllK',
    },
};
characterArt.neonwidow = makePixelArt('neonwidow');

// --- Filhote de aranha (inimigo do Distrito Zero) ---
// Inimigo comum do Mundo das Teias: o mesmo desenho da Viúva, pequeno e com marcas verdes.
pixelCharacters.spiderling = {
    size: 64,
    legStart: 46,
    palette: {
        K: OUTLINE, B: '#2a4a1e', b: '#447034', L: '#36582a', l: '#55823e', C: '#b6ff2a', P: '#6dff8a', E: '#ff3b3b', e: '#ffb0a0', F: '#d8e0ea', J: '#b6ff2a',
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
        '..................KKKKKKKK',
        '...............KKKBBBBBBBBKKK',
        '.............KKBBBBBBBBBBBBBBKK',
        '...........KKBBBBBBBBBBBBBBBBBBKK',
        '..........KBBBBbbbbbbbbBBBBBBBBBBK',
        '.........KBBBbbbbbbbbbbbbBBBBBBBBBK',
        '........KBBBbbbbbbbbbbbbbbBBBBBBBBBK...................KK',
        '.......KBBBbbbbbbbbbbbbbbbbBBBBBBBBBK.................KllK',
        '.......KBBbbbbbbbbbbbbbbbbbbBBBBBBBBK................KllllK',
        '......KBBBbbbbbbbbbbbbCbbbbbBBBBBBBBBK...............KllJlK',
        '......KBBBbbbbbbbbbbbCbCbbbbBBBBBBBBBK..............KlllllK',
        '......KBBBbbbbbbbbbbCbbbCbbbBBBBBBBBBK.KKKKKKKK....KllllllK',
        '.....KBBBBBbbbbbbbbCbbbbbCbBBBBBBBBBBBKBBBBBBBBKKKKKlllKlllK',
        '.....KBBBBBBbbbbbbCbbCCCbllBBBBBBBBBBBBBBBBBBBBBBBBllllKlllK',
        '.....KBBBBBBBbbbbbbbbCCCllllBBBBBBBBBBBbbbbbbBBBBBllllBEBllK',
        '.....KBBBBBBBBBbbbPbbCCCllJlBBBBBBBBBbbllbbbbbBBBllllllBBlllK',
        '.....KBBBBBBBBBBBBBPBBBBBllllBBBBBBBbbllllbbbbBBBlllllllBBllK',
        '.....KBBBBBBBBBBBBBBPBBBlllllBBBBBBBbbllJlbbbBBBllllllJlEBlllK',
        '......KBBBBBBBBBBBBBBPBPllllllBBBBBBbbllllbbbBBlllllllllBBlllK',
        '......KBBBBBBBBBBBBBBBPBllllllBBBBBBbbllllbbbBBlllllllllBBBllK',
        '......KBBBBBBBBBBBBBBBBBllBllllBBBBBBbllllbbbBllllllBBllBEBlllK',
        '.......KBBBBBBBBBBBBBBBBllBllllBBBBBBBllllbbbllllllBBBllBBKKllK',
        '......KLBBBBBBBBBBBBBBBBllBBllllBBBBBBllllBBllllllBBBBllBBKKlllK',
        '......KLLBBBBBBBBBBBBBBBllBBllllBBBBBBllllBlllllBBBFFBlllK.KlllK',
        '......KLLKBBBBBBBBBBBBBlllBBBllBBBBBBBlllllllllBBBBFFBlllK..KllK',
        '......KLLKCBBBCBBBCBBBClllCBBBCBBBBBBBllllllllBBBBBFFKKllK..Klll',
        '.....KLLLKKKKBBBBBBBBBBlllBBBBBLLKBBBBBllBBllBBBBBBBFKKllFK..Kll',
        '.....KLLLK...KKBBBBBBBBllBBBBKKLLKKBBBBllBBBBBBBBBBKFFKlllFK.Kll',
        '.....KLLK......KLLBBBBBllBKKK.KLLK.KKBBllBBBBBBBBKKKFFKlllFK..KK',
        '.....KLLK.....KLLLKKKKKllK....KLLK...KKllBBBBBBLLK.KFFKKllK',
        '....KLLLK.....KLLK....KllK....KLLK....KllKKKKKKLLK..KK.KllK',
        '....KLLLK.....KLLK....KllK....KLLK....KllK....KLLK.....KllK',
        '....KLLK......KLLK...KlllK...KLLLK....KllK....KLLLK....KlllK',
        '....KLLK......KLLK...KlllK...KLLK.....KllK.....KLLK....KlllK',
        '...KLLLK.....KLLLK...KlllK...KLLK.....KllK.....KLLK.....KllK',
        '...KLLLK.....KLLLK...KllK....KLLK.....KllK.....KLLK.....KllK',
        '...KLLK......KLLK....KllK....KLLK.....KllK.....KLLK.....KlllK',
        '...KLLK......KLLK....KllK....KLLK.....KllK.....KLLK.....KlllK',
        '..KLLLK......KLLK....KllK....KLLK.....KllK.....KLLK......KllK',
        '..KLLLK......KLLK...KlllK...KLLLK.....KllK.....KLLLK.....KllK',
        '..KLLK......KLLLK...KlllK...KLLLK.....KllK.....KLLLK.....KllK',
        '..KLLK......KLLK....KlllK...KLLK......KllK......KLLK.....KlllK',
        '...KK.......KLLK....KllK....KLLK......KllK......KLLK.....KlllK',
        '............KLLK....KllK....KLLK......KllK......KLLK......KllK',
        '.............KK.....KllK....KLLK......KllK......KLLK......KllK',
        '.....................KK......KK........KK........KK........KK',
    ],
    attack: {
        9: '.......................................................KK',
        10: '......................................................KllK',
        11: '.....................................................KllllK',
        12: '.....................................................KllJlK',
        13: '.....................................................KllllK',
        14: '....................................................KlllllK',
        15: '....................................................KllllllK',
        16: '....................................................KllllllK',
        17: '..................KKKKKKKK.........................KllllKllK',
        18: '...............KKKBBBBBBBBKKK......................KlllKKlllK',
        19: '.............KKBBBBBBBBBBBBBBKK....................KlllK.KllK',
        20: '...........KKBBBBBBBBBBBBBBBBBBKK.................KllllK.KlllK',
        21: '..........KBBBBbbbbbbbbBBBBBBBBBBK................KlllK..KlllK',
        22: '.........KBBBbbbbbbbbbbbbBBBBBBBBBK...............KlllK...KllK',
        23: '........KBBBbbbbbbbbbbbbbbBBBBBBBBBK.............KllllK...KlllK',
        24: '.......KBBBbbbbbbbbbbbbbbbbBBBBBBBBBK............KlllK.....KllK',
        25: '.......KBBbbbbbbbbbbbbbbbbbbBBBBBBBBK...........KllllK.....KlllK',
        26: '......KBBBbbbbbbbbbbbbCbbbbbBBBBBBBBBK..........KllllK.....KlllK',
        27: '......KBBBbbbbbbbbbbbCbCbbbbBBBBBBBBBK..........KlllK.......KllK',
        28: '......KBBBbbbbbbbbbbCbbbCbbbBBBBBBBBBK.KKKKKKKKKllllK.......Klll',
        29: '.....KBBBBBbbbbbbbbCbbbbbCbBBBBBBBBBBBKBBBBBBBBKlllKKKK......Kll',
        30: '.....KBBBBBBbbbbbbCbbCCCbllBBBBBBBBBBBBBBBBBBBBBlllBBBBKK....Kll',
        31: '.....KBBBBBBBbbbbbbbbCCCllllBBBBBBBBBBBbbbbbbBBllllBEBBEBK....KK',
        32: '.....KBBBBBBBBBbbbPbbCCCllJlBBBBBBBBBbbllbbbbbBlllBBBllBBBK',
        33: '.....KBBBBBBBBBBBBBPBBBBBllllBBBBBBBbbllllbbbbBlllBBllllBBK',
        34: '.....KBBBBBBBBBBBBBBPBBBlllllBBBBBBBbbllJlbbbBllllBlllJlEBBK',
        35: '......KBBBBBBBBBBBBBBPBPllllllBBBBBBbbllllbbbBlllBllllllBBBK',
        36: '......KBBBBBBBBBBBBBBBPBllllllBBBBBBbbllllbbbBllllllllllBBBK',
        37: '......KBBBBBBBBBBBBBBBBBllBllllBBBBBBbllllbbblllllllBBllBEBK',
        38: '.......KBBBBBBBBBBBBBBBBllBllllBBBBBBBllllbbbllllllBBBllBBK',
        39: '......KLBBBBBBBBBBBBBBBBllBBllllBBBBBBllllBBllllllBBBBllBBK',
        40: '......KLLBBBBBBBBBBBBBBBllBBllllBBBBBBllllBlllllBBBFFBlllK',
        41: '......KLLKBBBBBBBBBBBBBlllBBBllBBBBBBBlllllllllBBBBFFBlllK',
        42: '......KLLKCBBBCBBBCBBBClllCBBBCBBBBBBBllllllllBBBBBFFKKllK',
        43: '.....KLLLKKKKBBBBBBBBBBlllBBBBBLLKBBBBBllBBllBBBBBBBFKKllK',
        44: '.....KLLLK...KKBBBBBBBBllBBBBKKLLKKBBBBllBBBBBBBBBBKFKKlllK',
        45: '.....KLLK......KLLBBBBBllBKKK.KLLK.KKBBllBBBBBBBBKKKFKKlllK',
        46: '.....KLLK.....KLLLKKKKKllK....KLLK...KKllBBBBBBLLK.KFK.KllK',
        47: '....KLLLK.....KLLK....KllK....KLLK....KllKKKKKKLLK.KFFKKllFK',
        48: '....KLLLK.....KLLK....KllK....KLLK....KllK....KLLK.KFFKKllFK',
        49: '....KLLK......KLLK...KlllK...KLLLK....KllK....KLLLKKFFKKlllK',
        50: '....KLLK......KLLK...KlllK...KLLK.....KllK.....KLLK.KK.KlllK',
    },
};
characterArt.spiderling = makePixelArt('spiderling');

// --- Gatuno (inimigo do Distrito Zero) ---
// Chefe da Casa do Gato: gato ladrão de quatro patas, máscara de bandido, rabo listrado e garras de metal.
pixelCharacters.gatuno = {
    size: 64,
    legStart: 46,
    palette: {
        K: OUTLINE, F: '#9a8a7a', f: '#6e6052', S: '#5a4c40', W: '#e8dcc8', M: '#141018', Y: '#ffe34a', N: '#ff7aa8', C: '#cfd6e2', c: '#7c8598', R: '#ff4d8a', r: '#b02a5a', T: '#3a2e28',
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
        '...........KK',
        '..........KSSK',
        '.........KSSSSK',
        '........KFSSSSK',
        '.......KFFFSSK',
        '.......KFFFFK',
        '......KFFFFFK',
        '......KFFFFK',
        '.....KSSFFK..................................K.......K',
        '.....KSSSSK.................................KFK.....KFK',
        '.....KSSSSK................................KFFFKKKKKFFFK',
        '....KFSSSK................................KFFNFFFFFFFNFFK',
        '....KFFFFK...............................KFFNNNFFFFFNNNFFK',
        '....KFFFFK................................KFFFFFFFFFFFFFFK',
        '....KFFFFK................................KFFFFFFFFFFFFFFK',
        '....KSFFSK...............................KFFFFFFFFFFFFFFFFKK',
        '....KSSSSK..............................KFMMMMMMMMMMMMMMMMMMK',
        '.....KSSSSK.............................KFMMMMMYYMMMMMYYMMMMK',
        '.....KSSSSK.............................KFMMMMMYYMMMMMYYMMMMK',
        '.....KFSSFFK............................KFMMMMMMMMMMMMMMMMMMK',
        '......KFFFFK..........KK..KKKKKKKKKKKKK.KFFFFFFFFFFFFWWWWWNNKK',
        '......KFFFFFK........KSSKKFSSFFFSSFFFSSKKFFFFFFFFFFFWWWWWWWWWWK',
        '.......KFFFFSK......KKSSFFFSSFFFSSFFFSSFFKFFFFFFFFFFWWWWWWWWKKWK',
        '........KFSSSSK....KFFSSFFFSSFFFSSFFFSSFFFFFFFFFFFFFFWWWWWWKKKK',
        '.........KSSSSK..KKFFFSSFFFSSFFFSSFFFSSFFFFFFFFFFFFFFFFFFKKKWWWK',
        '.........KSSSSSKKFFFFFSSFFFSSFFFSSFFFSSFFFFFFFFFFFFFFFFKK...KKK',
        '..........KSSSFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFKK',
        '...........KFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFKKKKK',
        '............KFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFK',
        '.............KFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFK',
        '..............KFFFFFFFFFFFFFFWWWWWWWWWWFFFFFFFFFFK',
        '..............KFFFFFFFFFFWWWWWWWWWWWWWWWWWWFFFFFFK',
        '...............KFFFFFFFFWWWWWWWWWWWWWWWWWWWWFFFFK',
        '...............KFFFFFFFWWWWWWWWWWWWWWWWffffFFFFFFK',
        '................KFFFFFFWWWWWWWWWWWWWWWWffffFFFFFFK',
        '.................KfFFFFFWWWWWWWWWWWWWWWffffWFFFFFK',
        '.................KffFFFFFWWWWWWWWWWWWWWfffffFFFFFK',
        '.................KfffffFFFFFFWWWWWWWWWWfffffFFFFFK',
        '.................KfffffKFFFFFFFFFFFFFFKfffffFFFFFK',
        '................KffffffKFFFFFKKKKKKKKKKfffffFFFFFK',
        '................KffffffKFFFFFK........KfffffFFFFFK',
        '................KfffffKKFFFFFK........KfffffFFFFFK',
        '................KfffffKKFFFFFK........KfffffFFFFFK',
        '................KfffffKKFFFFFFK.......KfffffFFFFFK',
        '................KfffffKKFFFFFFK.......KfffffFFFFFK',
        '................KfffffKKFFFFFFK.......KfffffFFFFFK',
        '...............KffffffKKFFFFFFK........KffffFFFFFFK',
        '...............KWWWWWWWKWWWWWWWK......KWWWWWWWWWWWWK',
        '...............KWWWWWWWKWWWWWWWK......KWWWWWWWWWWWWK',
        '...............KWWWWWWWKWWWWWWWK......KWWWWWWWWWWWWK',
        '................KKKKKKK.KKKKKKK........KKKKKKKKKKKK',
    ],
    attack: {
        35: '.........KSSSSK..KKFFFSSFFFSSFFFSSFFFSSFFFFFFFFFFFFFFFFMWMWKWWWK',
        36: '.........KSSSSSKKFFFFFSSFFFSSFFFSSFFFSSFFFFFFFFFFFFFFFFMMMMKKKK',
        37: '..........KSSSFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFKKKKKK',
        40: '.............KFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFK.....KKKKKKKK',
        41: '..............KFFFFFFFFFFFFFFWWWWWWWWWWFFFFFFFFFFKKKKKKWWWWCCCCK',
        42: '..............KFFFFFFFFFFWWWWWWWWWWWWWWWWWWFFFFFFFFFFFWWWWWWKKK',
        43: '...............KFFFFFFFFWWWWWWWWWWWWWWWWWWWFFFFFFFFFFFWWWWWCCCCK',
        44: '...............KFFFFFFFWWWWWWWWWWWWWWWWfffFFFFFFFFFFFFWWWWWCCCCK',
        45: '................KFFFFFFWWWWWWWWWWWWWWWWfffFFFFFFFFFFFFWWWWWWKKK',
        46: '.................KfFFFFFWWWWWWWWWWWWWWWffffFFFFFFFFFFFFWWWWCCCCK',
        47: '.................KffFFFFFWWWWWWWWWWWWWWfffffFFKKKKKKKKKKKKKKKKK',
        48: '.................KfffffFFFFFFWWWWWWWWWWfffffKK',
        49: '.................KfffffKFFFFFFFFFFFFFFKfffffK',
        50: '................KffffffKFFFFFKKKKKKKKKKfffffK',
        51: '................KffffffKFFFFFK........KfffffK',
        52: '................KfffffKKFFFFFK........KfffffK',
        53: '................KfffffKKFFFFFK........KfffffK',
        54: '................KfffffKKFFFFFFK.......KfffffK',
        55: '................KfffffKKFFFFFFK.......KfffffK',
        56: '................KfffffKKFFFFFFK.......KfffffK',
        57: '...............KffffffKKFFFFFFK........KffffKK',
        58: '...............KWWWWWWWKWWWWWWWK......KWWWWWWWK',
        59: '...............KWWWWWWWKWWWWWWWK......KWWWWWWWK',
        60: '...............KWWWWWWWKWWWWWWWK......KWWWWWWWK',
        61: '................KKKKKKK.KKKKKKK........KKKKKKK',
    },
};
characterArt.gatuno = makePixelArt('gatuno');

// --- Gato capanga (inimigo do Distrito Zero) ---
// Inimigo comum da Casa do Gato: os capangas do Gatuno, gatos pretos de olho verde.
pixelCharacters.alleycat = {
    size: 64,
    legStart: 46,
    palette: {
        K: OUTLINE, F: '#2e2836', f: '#1c1822', S: '#3c3446', W: '#5a5266', M: '#2e2836', Y: '#b6ff2a', N: '#ff7aa8', C: '#cfd6e2', c: '#7c8598', R: '#ff4d8a', r: '#b02a5a', T: '#3a2e28',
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
        '...........KK',
        '..........KSSK',
        '.........KSSSSK',
        '........KFSSSSK',
        '.......KFFFSSK',
        '.......KFFFFK',
        '......KFFFFFK',
        '......KFFFFK',
        '.....KSSFFK..................................K.......K',
        '.....KSSSSK.................................KFK.....KFK',
        '.....KSSSSK................................KFFFKKKKKFFFK',
        '....KFSSSK................................KFFNFFFFFFFNFFK',
        '....KFFFFK...............................KFFNNNFFFFFNNNFFK',
        '....KFFFFK................................KFFFFFFFFFFFFFFK',
        '....KFFFFK................................KFFFFFFFFFFFFFFK',
        '....KSFFSK...............................KFFFFFFFFFFFFFFFFKK',
        '....KSSSSK..............................KFMMMMMMMMMMMMMMMMMMK',
        '.....KSSSSK.............................KFMMMMMYYMMMMMYYMMMMK',
        '.....KSSSSK.............................KFMMMMMYYMMMMMYYMMMMK',
        '.....KFSSFFK............................KFMMMMMMMMMMMMMMMMMMK',
        '......KFFFFK..........KK..KKKKKKKKKKKKK.KFFFFFFFFFFFFWWWWWNNKK',
        '......KFFFFFK........KSSKKFSSFFFSSFFFSSKKFFFFFFFFFFFWWWWWWWWWWK',
        '.......KFFFFSK......KKSSFFFSSFFFSSFFFSSFFKFFFFFFFFFFWWWWWWWWKKWK',
        '........KFSSSSK....KFFSSFFFSSFFFSSFFFSSFFFFFFFFFFFFFFWWWWWWKKKK',
        '.........KSSSSK..KKFFFSSFFFSSFFFSSFFFSSFFFFFFFFFFFFFFFFFFKKKWWWK',
        '.........KSSSSSKKFFFFFSSFFFSSFFFSSFFFSSFFFFFFFFFFFFFFFFKK...KKK',
        '..........KSSSFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFKK',
        '...........KFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFKKKKK',
        '............KFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFK',
        '.............KFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFK',
        '..............KFFFFFFFFFFFFFFWWWWWWWWWWFFFFFFFFFFK',
        '..............KFFFFFFFFFFWWWWWWWWWWWWWWWWWWFFFFFFK',
        '...............KFFFFFFFFWWWWWWWWWWWWWWWWWWWWFFFFK',
        '...............KFFFFFFFWWWWWWWWWWWWWWWWffffFFFFFFK',
        '................KFFFFFFWWWWWWWWWWWWWWWWffffFFFFFFK',
        '.................KfFFFFFWWWWWWWWWWWWWWWffffWFFFFFK',
        '.................KffFFFFFWWWWWWWWWWWWWWfffffFFFFFK',
        '.................KfffffFFFFFFWWWWWWWWWWfffffFFFFFK',
        '.................KfffffKFFFFFFFFFFFFFFKfffffFFFFFK',
        '................KffffffKFFFFFKKKKKKKKKKfffffFFFFFK',
        '................KffffffKFFFFFK........KfffffFFFFFK',
        '................KfffffKKFFFFFK........KfffffFFFFFK',
        '................KfffffKKFFFFFK........KfffffFFFFFK',
        '................KfffffKKFFFFFFK.......KfffffFFFFFK',
        '................KfffffKKFFFFFFK.......KfffffFFFFFK',
        '................KfffffKKFFFFFFK.......KfffffFFFFFK',
        '...............KffffffKKFFFFFFK........KffffFFFFFFK',
        '...............KWWWWWWWKWWWWWWWK......KWWWWWWWWWWWWK',
        '...............KWWWWWWWKWWWWWWWK......KWWWWWWWWWWWWK',
        '...............KWWWWWWWKWWWWWWWK......KWWWWWWWWWWWWK',
        '................KKKKKKK.KKKKKKK........KKKKKKKKKKKK',
    ],
    attack: {
        35: '.........KSSSSK..KKFFFSSFFFSSFFFSSFFFSSFFFFFFFFFFFFFFFFMWMWKWWWK',
        36: '.........KSSSSSKKFFFFFSSFFFSSFFFSSFFFSSFFFFFFFFFFFFFFFFMMMMKKKK',
        37: '..........KSSSFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFKKKKKK',
        40: '.............KFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFK.....KKKKKKKK',
        41: '..............KFFFFFFFFFFFFFFWWWWWWWWWWFFFFFFFFFFKKKKKKWWWWCCCCK',
        42: '..............KFFFFFFFFFFWWWWWWWWWWWWWWWWWWFFFFFFFFFFFWWWWWWKKK',
        43: '...............KFFFFFFFFWWWWWWWWWWWWWWWWWWWFFFFFFFFFFFWWWWWCCCCK',
        44: '...............KFFFFFFFWWWWWWWWWWWWWWWWfffFFFFFFFFFFFFWWWWWCCCCK',
        45: '................KFFFFFFWWWWWWWWWWWWWWWWfffFFFFFFFFFFFFWWWWWWKKK',
        46: '.................KfFFFFFWWWWWWWWWWWWWWWffffFFFFFFFFFFFFWWWWCCCCK',
        47: '.................KffFFFFFWWWWWWWWWWWWWWfffffFFKKKKKKKKKKKKKKKKK',
        48: '.................KfffffFFFFFFWWWWWWWWWWfffffKK',
        49: '.................KfffffKFFFFFFFFFFFFFFKfffffK',
        50: '................KffffffKFFFFFKKKKKKKKKKfffffK',
        51: '................KffffffKFFFFFK........KfffffK',
        52: '................KfffffKKFFFFFK........KfffffK',
        53: '................KfffffKKFFFFFK........KfffffK',
        54: '................KfffffKKFFFFFFK.......KfffffK',
        55: '................KfffffKKFFFFFFK.......KfffffK',
        56: '................KfffffKKFFFFFFK.......KfffffK',
        57: '...............KffffffKKFFFFFFK........KffffKK',
        58: '...............KWWWWWWWKWWWWWWWK......KWWWWWWWK',
        59: '...............KWWWWWWWKWWWWWWWK......KWWWWWWWK',
        60: '...............KWWWWWWWKWWWWWWWK......KWWWWWWWK',
        61: '................KKKKKKK.KKKKKKK........KKKKKKK',
    },
};
characterArt.alleycat = makePixelArt('alleycat');

// --- Inimigos comuns dos mundos novos ---
Object.assign(ENEMY_TYPES, {
    // Mundo das Teias: rápidos, fracos e em bando
    spiderling: { name: 'Filhote de aranha', hp: 45, damage: 6, speed: 3.0, radius: 11, height: 34, reach: 18, windup: 14, cooldown: 40, push: 2 },
    // Casa do Gato: capangas do Gatuno, dão bote
    alleycat: { name: 'Gato capanga', hp: 65, damage: 8, speed: 2.7, radius: 12, height: 44, reach: 30, windup: 16, cooldown: 48, push: 3, lunge: 7 },
});

// --- Chefes ---
// Ficam na sala final do mundo deles. Usam a base das elites (barra no alto, golpes avisados no chão, dano em
// quem está no caminho, empurrão reduzido) com vida de chefe e golpes próprios. Com metade da vida, ficam mais
// rápidos (os golpes voltam mais cedo).
Object.assign(ELITE_TYPES, {
    neonwidow: { name: 'Viúva Neon', hp: 1200, damage: 14, speed: 1.8, radius: 34, height: 120, reach: 46, windup: 24, cooldown: 60, push: 6 },
    gatuno: { name: 'Gatuno', hp: 1400, damage: 12, speed: 2.3, radius: 26, height: 118, reach: 44, windup: 18, cooldown: 50, push: 5 },
});
const BOSS_RAGE_AT = 0.5;
// Viúva Neon
const WIDOW_WEB_SHOTS = 3, WIDOW_WEB_DAMAGE = 10;
const WIDOW_LEAP_WARN = 55, WIDOW_LEAP_RADIUS = 105, WIDOW_LEAP_DAMAGE = 30;
const WIDOW_EGGS = 2, WIDOW_EGG_HATCH = 160, WIDOW_EGG_BABIES = 2, WIDOW_MAX_BABIES = 4;
// Gatuno
const YARN_MAX = 3, YARN_MAX_RAGE = 4, YARN_SPEED = 6.5, YARN_LIFE = 600, YARN_RADIUS = 14, YARN_DAMAGE = 14, YARN_HIT_CD = 45;
const CLAW_WARN = 32, CLAW_RANGE = 160, CLAW_ARC = 1.15, CLAW_HITS = 3, CLAW_DAMAGE = 12;
const MEOW_WARN = 60, MEOW_RADIUS = 175, MEOW_STUN = 70, MEOW_DAMAGE = 10;

class DistrictBoss extends EliteEnemy {
    constructor(kind, x, y, scale, humans) {
        super(kind, x, y, scale, [], humans);
        this.isDistrictBoss = true;
        this.skillCd = 100;
        this.spawnTimer = 40;
    }
    rage() { return this.health < this.maxHealth * BOSS_RAGE_AT; }
    endSkill(cooldown) { super.endSkill(cooldown * (this.rage() ? 0.7 : 1)); }
}

// =====================================================================
// Viúva Neon: aranha gigante do Mundo das Teias
// =====================================================================
// Teia: três bolas de teia em leque (deixam lento). Salto: marca um círculo no chão e cai em cima.
// Ninho: bota ovos que viram filhotes. Com metade da vida, espalha teias pelo chão da sala.
class NeonWidow extends DistrictBoss {
    startSkill(target, d) {
        const options = ['web', 'web', 'leap'];
        const babies = fighters.filter(f => f.characterType === 'spiderling' && !f.isDead).length + district.eggs.length * WIDOW_EGG_BABIES;
        if (babies < WIDOW_MAX_BABIES) options.push('eggs');
        if (this.rage() && !this.webbed) options.push('webfield');
        const kind = options[Math.floor(Math.random() * options.length)];
        this.walkFrame = null; this.moveX = 0; this.moveY = 0;
        if (kind === 'web') {
            const base = Math.atan2(target.y - this.y, target.x - this.x);
            for (let i = 0; i < WIDOW_WEB_SHOTS; i++) {
                const a = base + (i - (WIDOW_WEB_SHOTS - 1) / 2) * 0.28;
                projectiles.push(new Projectile(this, 'web', Math.round(WIDOW_WEB_DAMAGE * this.damageScale()), { x: Math.cos(a), y: Math.sin(a) }, 8));
            }
            sfx.play('web_shot');
            this.attackAge = 2; this.isAttacking = true; this.attackType = 'punch';
            this.mobState = 'recover'; this.mobTimer = 14; // pose de golpe por um instante
            this.skillCd = 100 * this.cdMul * (this.rage() ? 0.7 : 1);
            return true;
        }
        if (kind === 'leap') {
            this.skill = { kind: 'leap', t: WIDOW_LEAP_WARN, at: { x: target.x, y: target.y }, from: { x: this.x, y: this.y } };
            return true;
        }
        if (kind === 'eggs') {
            for (let i = 0; i < WIDOW_EGGS; i++) {
                const a = Math.random() * Math.PI * 2;
                district.eggs.push({ x: Math.max(arena.left + 20, Math.min(arena.right - 20, this.x + Math.cos(a) * 80)), y: Math.max(arena.top + 20, Math.min(arena.bottom - 20, this.y + Math.sin(a) * 50)), t: WIDOW_EGG_HATCH });
            }
            floatingTexts.push(new FloatingText(this.x, this.y - this.height - 10, 'NINHO!', '#b6ff2a'));
            sfx.play('heal');
            this.skillCd = 260 * this.cdMul;
            return true;
        }
        // Teias pelo chão da sala (uma vez, na fúria)
        this.webbed = true;
        const room = district.current;
        district.webs.push(...makeRoomWebs(room), ...makeRoomWebs(room));
        floatingTexts.push(new FloatingText(this.x, this.y - this.height - 10, 'TEIAS!', '#d8d0f0'));
        this.skillCd = 120;
        return true;
    }

    runSkill(target) {
        const s = this.skill;
        if (s.kind !== 'leap') return super.runSkill(target);
        s.t--;
        // agacha durante o aviso; nos últimos passos, voa até o círculo
        const fly = 18;
        if (s.t < fly) {
            const k = 1 - s.t / fly;
            this.x = s.from.x + (s.at.x - s.from.x) * k;
            this.y = s.from.y + (s.at.y - s.from.y) * k;
            this.z = Math.sin(k * Math.PI) * 90;
        }
        if (s.t > 0) return;
        this.z = 0;
        for (const p of this.playersNear(this.x, this.y, WIDOW_LEAP_RADIUS)) this.hitPlayer(p, WIDOW_LEAP_DAMAGE * this.damageScale(), directionTo(this, p), 9);
        screenShake = Math.max(screenShake, 11);
        sfx.play('boss_slam');
        for (let i = 0; i < 20; i++) {
            const a = (i / 20) * Math.PI * 2;
            particles.push(new Particle(this.x + Math.cos(a) * 30, this.y + Math.sin(a) * 12, '#9a8ab8', 0, { x: Math.cos(a) * 5, y: Math.sin(a) * 2 }));
        }
        this.endSkill(150);
    }

    drawWarnings() {
        const s = this.skill;
        if (s && s.kind === 'leap' && !this.isDead) {
            const k = 1 - s.t / WIDOW_LEAP_WARN;
            ctx.save();
            ctx.fillStyle = 'rgba(255, 40, 60, 0.12)';
            ctx.strokeStyle = 'rgba(255, 59, 107, 0.85)';
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.ellipse(s.at.x, s.at.y, WIDOW_LEAP_RADIUS, WIDOW_LEAP_RADIUS * 0.45, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = 'rgba(255, 59, 107, 0.35)';
            ctx.beginPath(); ctx.ellipse(s.at.x, s.at.y, WIDOW_LEAP_RADIUS * k, WIDOW_LEAP_RADIUS * 0.45 * k, 0, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
            return;
        }
        super.drawWarnings();
    }
}

// =====================================================================
// Gatuno: o gato ladrão da Casa do Gato
// =====================================================================
// Novelo: joga novelos de lã que quicam nas paredes e ficam rolando pela sala (até 3; 4 na fúria).
// Garras: avisa um leque na frente e dá três arranhões avançando. Miado: um círculo grande em volta dele;
// quem estiver dentro no fim fica atordoado.
class Gatuno extends DistrictBoss {
    startSkill(target, d) {
        const max = this.rage() ? YARN_MAX_RAGE : YARN_MAX;
        const options = [];
        if (district.yarns.length < max) options.push('yarn', 'yarn');
        if (d < 230) options.push('claws', 'claws');
        options.push('meow');
        const kind = options[Math.floor(Math.random() * options.length)];
        this.walkFrame = null; this.moveX = 0; this.moveY = 0;
        if (kind === 'yarn') {
            const a = Math.atan2(target.y - this.y, target.x - this.x) + (Math.random() - 0.5) * 0.6;
            district.yarns.push({ x: this.x + Math.cos(a) * 30, y: this.y + Math.sin(a) * 20, vx: Math.cos(a) * YARN_SPEED, vy: Math.sin(a) * YARN_SPEED, life: YARN_LIFE, spin: 0, hits: new Map(), trail: [] });
            sfx.play('swing');
            floatingTexts.push(new FloatingText(this.x, this.y - this.height - 10, 'NOVELO!', '#ff4d8a'));
            this.attackAge = 2; this.isAttacking = true; this.attackType = 'punch';
            this.mobState = 'recover'; this.mobTimer = 14;
            this.skillCd = 110 * this.cdMul * (this.rage() ? 0.7 : 1);
            return true;
        }
        if (kind === 'claws') {
            this.skill = { kind: 'claws', t: CLAW_WARN, dir: directionTo(this, target), hits: 0, gap: 0 };
            return true;
        }
        this.skill = { kind: 'meow', t: MEOW_WARN };
        return true;
    }

    runSkill(target) {
        const s = this.skill;
        if (s.kind === 'claws') {
            if (s.t > 0) {
                s.t--;
                s.dir = directionTo(this, target); // mira até o último instante
                this.facing = s.dir.x >= 0 ? 1 : -1;
                this.attackWindup = s.t; this.isAttacking = true; this.attackType = 'strong_punch';
                return;
            }
            // três arranhões, avançando um pouco a cada um
            if (--s.gap > 0) return;
            s.gap = 8;
            s.hits++;
            this.attackWindup = 0; this.attackAge = 4;
            this.x += s.dir.x * 22; this.y += s.dir.y * 22;
            for (const p of fighters) {
                if (p.isMob || !alive(p)) continue;
                const dx = p.x - this.x, dy = p.y - this.y, dist = Math.hypot(dx, dy);
                if (dist > CLAW_RANGE * 0.7 + p.radius) continue;
                if (dist > 0 && Math.acos(Math.max(-1, Math.min(1, (dx * s.dir.x + dy * s.dir.y) / dist))) > CLAW_ARC / 2) continue;
                this.hitPlayer(p, CLAW_DAMAGE * this.damageScale(), s.dir, 4);
            }
            sfx.play('blade_swing');
            if (window.pixelFx) pixelFx.spawn('claw-swipe', { x: this.x, y: this.y, flip: s.dir.x < 0, palette: 'arcane', seed: Math.floor(Math.random() * 1000) });
            if (s.hits >= CLAW_HITS) this.endSkill(90);
            return;
        }
        if (s.kind === 'meow') {
            if (--s.t > 0) return;
            for (const p of this.playersNear(this.x, this.y, MEOW_RADIUS)) {
                this.hitPlayer(p, MEOW_DAMAGE * this.damageScale(), null, 0);
                if (!(p.dashInvuln > 0)) { p.isParalyzed = true; p.paralysisTimer = Math.max(p.paralysisTimer, MEOW_STUN); }
            }
            floatingTexts.push(new FloatingText(this.x, this.y - this.height - 14, 'MIAAAAU!', '#ffe34a'));
            screenShake = Math.max(screenShake, 8);
            sfx.play('boss_roar');
            for (let i = 0; i < 3; i++) district.meowRings.push({ x: this.x, y: this.y, t: 20 + i * 6, max: 20 + i * 6 });
            this.endSkill(200);
            return;
        }
        super.runSkill(target);
    }

    drawWarnings() {
        const s = this.skill;
        if (!s || this.isDead) return;
        ctx.save();
        if (s.kind === 'claws' && s.t > 0) {
            const a = Math.atan2(s.dir.y, s.dir.x), k = 1 - s.t / CLAW_WARN;
            ctx.fillStyle = 'rgba(255, 40, 60, 0.12)';
            ctx.strokeStyle = 'rgba(255, 59, 107, 0.85)';
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(this.x, this.y); ctx.arc(this.x, this.y, CLAW_RANGE, a - CLAW_ARC / 2, a + CLAW_ARC / 2); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = 'rgba(255, 59, 107, 0.3)';
            ctx.beginPath(); ctx.moveTo(this.x, this.y); ctx.arc(this.x, this.y, CLAW_RANGE * k, a - CLAW_ARC / 2, a + CLAW_ARC / 2); ctx.closePath(); ctx.fill();
        } else if (s.kind === 'meow') {
            const k = 1 - s.t / MEOW_WARN;
            ctx.fillStyle = 'rgba(255, 227, 74, 0.1)';
            ctx.strokeStyle = `rgba(255, 227, 74, ${0.5 + 0.4 * Math.sin(s.t * 0.4)})`;
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.ellipse(this.x, this.y, MEOW_RADIUS, MEOW_RADIUS * 0.45, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = 'rgba(255, 227, 74, 0.25)';
            ctx.beginPath(); ctx.ellipse(this.x, this.y, MEOW_RADIUS * k, MEOW_RADIUS * 0.45 * k, 0, 0, Math.PI * 2); ctx.fill();
            ctx.font = 'bold 16px Orbitron, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillStyle = '#ffe34a';
            ctx.fillText('♪', this.x + Math.sin(s.t * 0.3) * 30, this.y - this.height - 20 - k * 20);
        }
        ctx.restore();
    }
}

// Cria o chefe certo para o mundo
function makeDistrictBoss(kind, x, y, scale, humans) {
    if (kind === 'matriarca') return new DistrictMatriarca(x, y, scale, humans); // chefe da Neon City (matriarca.js)
    return kind === 'gatuno' ? new Gatuno(kind, x, y, scale, humans) : new NeonWidow(kind, x, y, scale, humans);
}

// --- Coisas que os chefes deixam na sala: ovos, novelos rolando e as ondas do miado ---
function updateBossHazards() {
    const d = district;
    // Ovos da Viúva: chocam e viram filhotes
    for (const egg of d.eggs) {
        if (--egg.t > 0) continue;
        for (let i = 0; i < WIDOW_EGG_BABIES; i++) {
            const baby = new DistrictEnemy('spiderling', egg.x + (i ? 14 : -14), egg.y, d.scale);
            baby.spawnTimer = 6;
            fighters.push(baby);
        }
        for (let i = 0; i < 6; i++) particles.push(new Particle(egg.x, egg.y - 8, '#e8f0d8', 0, { x: (Math.random() - 0.5) * 3, y: -Math.random() * 2 }));
    }
    d.eggs = d.eggs.filter(e => e.t > 0);
    // Novelos: quicam nas paredes e nos obstáculos, batem em quem encostar (cada um, de tempos em tempos)
    for (const y of d.yarns) {
        y.life--;
        y.spin += 0.3;
        y.x += y.vx; y.y += y.vy;
        if (y.x < arena.left + YARN_RADIUS) { y.x = arena.left + YARN_RADIUS; y.vx = Math.abs(y.vx); }
        if (y.x > arena.right - YARN_RADIUS) { y.x = arena.right - YARN_RADIUS; y.vx = -Math.abs(y.vx); }
        if (y.y < arena.top + YARN_RADIUS) { y.y = arena.top + YARN_RADIUS; y.vy = Math.abs(y.vy); }
        if (y.y > arena.bottom - YARN_RADIUS) { y.y = arena.bottom - YARN_RADIUS; y.vy = -Math.abs(y.vy); }
        for (const o of obstacles) {
            if (!circleHitsObstacle(y.x, y.y, YARN_RADIUS, o)) continue;
            const c = isRound(o) ? o : obstacleCenter(o);
            const n = normalize(y.x - c.x, y.y - c.y);
            const dot = y.vx * n.x + y.vy * n.y;
            if (dot < 0) { y.vx -= 2 * dot * n.x; y.vy -= 2 * dot * n.y; }
            y.x += n.x * 3; y.y += n.y * 3;
        }
        y.trail.push({ x: y.x, y: y.y });
        if (y.trail.length > 18) y.trail.shift();
        for (const p of fighters) {
            if (p.isMob || !alive(p)) continue;
            if (Math.hypot(p.x - y.x, p.y - y.y) > YARN_RADIUS + p.radius) continue;
            const last = y.hits.get(p) || -Infinity;
            if (d.steps - last < YARN_HIT_CD) continue;
            y.hits.set(p, d.steps);
            const boss = d.elite && alive(d.elite) ? d.elite : null;
            const defended = p.takeDamage(Math.round(YARN_DAMAGE * (boss ? boss.damageScale() : 1)), {}, boss);
            if (!defended) p.push(normalize(y.vx, y.vy), 5);
        }
    }
    d.yarns = d.yarns.filter(y => y.life > 0);
    for (const r of d.meowRings) r.t--;
    d.meowRings = d.meowRings.filter(r => r.t > 0);
}

function drawBossHazards() {
    const d = district;
    for (const egg of d.eggs) {
        const shake = egg.t < 40 ? Math.sin(egg.t * 1.5) * 2 : 0;
        ctx.save();
        ctx.fillStyle = 'rgba(5, 0, 15, 0.45)';
        ctx.beginPath(); ctx.ellipse(egg.x, egg.y, 10, 4, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#d8e8c0';
        ctx.beginPath(); ctx.ellipse(egg.x + shake, egg.y - 10, 9, 12, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#b6ff2a';
        ctx.globalAlpha = 0.5 + 0.5 * Math.sin(egg.t * 0.2);
        ctx.beginPath(); ctx.arc(egg.x + shake, egg.y - 12, 3, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    }
    for (const y of d.yarns) {
        if (y.life < 90 && Math.floor(y.life / 6) % 2 === 0) continue;
        ctx.save();
        // o fio que vai ficando para trás
        ctx.strokeStyle = 'rgba(255, 77, 138, 0.6)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        y.trail.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y - 12) : ctx.moveTo(p.x, p.y - 12)));
        ctx.stroke();
        ctx.fillStyle = 'rgba(5, 0, 15, 0.45)';
        ctx.beginPath(); ctx.ellipse(y.x, y.y, YARN_RADIUS, 5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.translate(y.x, y.y - 12);
        ctx.rotate(y.spin);
        ctx.fillStyle = '#ff4d8a';
        ctx.beginPath(); ctx.arc(0, 0, YARN_RADIUS, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#b02a5a';
        ctx.lineWidth = 2;
        for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.ellipse(0, 0, YARN_RADIUS - 2, (YARN_RADIUS - 2) * 0.4, k * 0.9, 0, Math.PI * 2); ctx.stroke(); }
        ctx.restore();
    }
    for (const r of d.meowRings) {
        const k = 1 - r.t / r.max;
        ctx.save();
        ctx.globalAlpha = 1 - k;
        ctx.strokeStyle = '#ffe34a';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(r.x, r.y, MEOW_RADIUS * (0.5 + k), MEOW_RADIUS * 0.45 * (0.5 + k), 0, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
    }
}
