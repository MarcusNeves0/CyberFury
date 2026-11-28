// --- Distrito Zero: inimigos comuns ---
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
        const type = ENEMY_TYPES[kind];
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
        if (this.hitFlash > 0) this.hitFlash--;
        if (this.spawnTimer > 0) { this.spawnTimer--; return; }
        if (this.heldBy && (!alive(this.heldBy) || this.heldBy.dunkTarget !== this)) { this.heldBy = null; this.heldSpin = 0; }
        if (this.heldBy) return; // agarrado pelo Coleone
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
            return;
        }
        if (this.mobCooldown > 0) this.mobCooldown--;

        const target = this.target = this.pickTarget();
        if (!target) { this.cancelAttack(); return; }
        const dir = directionTo(this, target);
        const d = distance(this, target);
        if (Math.abs(dir.x) > 0.05 && this.mobState !== 'windup') this.facing = dir.x > 0 ? 1 : -1;
        this.aim = dir;

        if (this.mobState === 'windup') {
            this.attackWindup = this.mobTimer; // o desenho puxa o corpo para trás enquanto prepara
            if (--this.mobTimer <= 0) this.strike(target);
            return;
        }
        if (this.mobState === 'recover') {
            if (--this.mobTimer <= 0) { this.mobState = 'chase'; this.isAttacking = false; }
            return;
        }
        if (this.characterType === 'zombie') this.thinkZombie(target, dir, d);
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
        if (this.characterType === 'zombie') {
            // Mordida/tapa: acerta se o jogador ainda estiver no alcance (dá para escapar na preparação)
            if (alive(target) && distance(this, target) <= this.type.reach + this.radius + target.radius + 8) {
                const defended = target.takeDamage(this.damage, {}, this);
                if (!defended) target.push(directionTo(this, target), this.type.push);
            }
            sfx.play('swing');
        } else {
            projectiles.push(new Projectile(this, 'robot_shot', this.damage, directionTo(this, target), this.type.shotSpeed));
            sfx.play('gear_shot');
        }
    }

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
