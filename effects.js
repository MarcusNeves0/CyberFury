// Efeitos e projéteis
// Projéteis, partículas, textos flutuantes, Muralhas, ondas de choque e explosões no chão.

// --- Classes do Jogo ---

// Projétil que anda pelo chão (é desenhado na altura do peito)
class Projectile {
    constructor(shooter, type, damage, direction, speed = 9) {
        this.shooter = shooter;
        this.type = type;
        this.damage = damage;
        this.x = shooter.x + direction.x * (FIGHTER_RADIUS + 6);
        this.y = shooter.y + direction.y * (FIGHTER_RADIUS + 6);
        this.vx = direction.x * speed;
        this.vy = direction.y * speed;
        this.radius = { pumpkin: 22, rocket_punch: 14, tornado: 16, football: 13, fenris_blade: 10, mamba_shot: 7, nail: 6, turret_shot: 6, pistol_shot: 6, web: 9, sina_bullet: 6, shark: 20, robot_shot: 7 }[type] || 12;
        // Duração em passos (com a velocidade, define o alcance dos tiros)
        this.life = { football: 200, mamba_shot: 34, nail: 30, turret_shot: 34, pistol_shot: 29, web: 30, sina_bullet: 30, shark: 60, robot_shot: 70 }[type] || 150;
        if (type === 'shark') this.hits = new Set(); // o tubarão atravessa: cada inimigo leva uma vez
        this.bounces = 0;
        this.isReturning = false;
        this.returnSpeed = 7; // bola puxada pelo especial volta mais rápido
        this.done = false;
    }

    // Bola do Craque: quica em paredes e obstáculos; os outros projéteis somem
    bounceOrBreak(normalX, normalY) {
        if (this.type !== 'football' || this.isReturning) { this.done = true; return; }
        if (normalX) this.vx = Math.abs(this.vx) * normalX;
        if (normalY) this.vy = Math.abs(this.vy) * normalY;
        this.bounces++;
        sfx.play('craque_kick');
    }

    update() {
        this.life--;
        if (this.isReturning) {
            // Volta para o Craque
            const dir = directionTo(this, this.shooter);
            this.vx = dir.x * this.returnSpeed;
            this.vy = dir.y * this.returnSpeed;
            if (this.returnSpeed > 7 && this.life % 3 === 0) {
                particles.push(new Particle(this.x, this.y - 30, 'rgba(120, 200, 255, 0.7)', 0, { x: 0, y: 0 }));
            }
            if (!alive(this.shooter) || distance(this, this.shooter) < 24) {
                if (alive(this.shooter)) this.shooter.ballCount = Math.min(this.shooter.maxBallCount, this.shooter.ballCount + 1);
                this.done = true;
                return;
            }
        }
        this.x += this.vx;
        this.y += this.vy;
        // Rastro de água do tubarão
        if (this.type === 'shark' && this.life % 2 === 0) {
            particles.push(new Particle(this.x, this.y - 22, 'rgba(120, 200, 255, 0.7)', 0, { x: -this.vx * 0.2 + (Math.random() - 0.5), y: -Math.random() * 1.5 }));
        }
        // Tiro em voo com efeito da pixelfx (PROJECTILE_TRAIL): acompanha o projétil, girado na direção dele
        if (window.pixelFx && !this.trailFx && PROJECTILE_TRAIL[this.type]) {
            const shot = this, { id, ...options } = PROJECTILE_TRAIL[this.type];
            this.trailFx = pixelFx.spawn(id, {
                ...options, x: this.x, y: this.y - 30, rotate: Math.atan2(this.vy, this.vx), seed: Math.floor(Math.random() * 1000),
                follow: e => {
                    e.x = shot.x; e.y = shot.y - 30; e.rotate = Math.atan2(shot.vy, shot.vx);
                    if (shot.done || shot.life <= 0) { e.follow = null; e.stop(); }
                },
            });
        }
        // Rastro do tubarão visto de cima: um V de espuma que se abre atrás da barbatana, em qualquer direção (pixelfx)
        if (this.type === 'shark' && window.pixelFx && !this.wakeFx) {
            const shark = this;
            this.wakeFx = pixelFx.spawn('shark-wake', {
                x: this.x, y: this.y, dir: [this.vx, this.vy], speed: Math.hypot(this.vx, this.vy) * 60 / 2, seed: Math.floor(Math.random() * 1000),
                follow: e => {
                    e.x = shark.x; e.y = shark.y;
                    if (shark.done || shark.life <= 0) { e.follow = null; e.stop(); }
                },
            });
        }

        if (this.isReturning) return;
        if (this.life <= 0) {
            // Bola que perdeu força fica no chão para o Craque buscar
            if (this.type === 'football') groundBalls.push({ x: this.x, y: this.y });
            this.done = true;
            return;
        }

        // Paredes da arena
        if (this.x < arena.left) { this.x = arena.left; this.bounceOrBreak(1, 0); }
        if (this.x > arena.right) { this.x = arena.right; this.bounceOrBreak(-1, 0); }
        if (this.y < arena.top) { this.y = arena.top; this.bounceOrBreak(0, 1); }
        if (this.y > arena.bottom) { this.y = arena.bottom; this.bounceOrBreak(0, -1); }
        if (this.done) return;

        // Torretas inimigas levam o tiro
        const turret = turrets.find(t => t.team !== this.shooter.team && Math.hypot(this.x - t.x, this.y - t.y) < this.radius + t.radius);
        if (turret) {
            turret.takeHit(this.damage);
            if (this.type === 'football') {
                // A bola do Craque quica na torreta em vez de sumir (e sai de dentro dela, para não bater de novo)
                const away = normalize(this.x - turret.x, this.y - turret.y);
                this.x = turret.x + away.x * (turret.radius + this.radius + 1);
                this.y = turret.y + away.y * (turret.radius + this.radius + 1);
                const speed = Math.hypot(this.vx, this.vy);
                this.vx = away.x * speed;
                this.vy = away.y * speed;
                this.bounces++;
            } else {
                this.done = true;
                return;
            }
        }

        // Obstáculos: árvores bloqueiam, caixas bloqueiam e levam dano (o tubarão arremessado passa por cima)
        for (const o of (this.type === 'shark' ? [] : obstacles)) {
            if (!circleHitsObstacle(this.x, this.y, this.radius, o)) continue;
            if (o.hp !== undefined) damageBox(o, this.damage);
            const center = obstacleCenter(o);
            const away = normalize(this.x - center.x, this.y - center.y);
            if (this.type === 'football') {
                // Reflete a bola na direção oposta ao obstáculo
                const dot = this.vx * away.x + this.vy * away.y;
                this.vx -= 2 * dot * away.x;
                this.vy -= 2 * dot * away.y;
                this.bounces++;
            } else {
                this.done = true;
                for (let i = 0; i < 6; i++) particles.push(new Particle(this.x, this.y - 30, '#ffb347', 0));
                if (this.type === 'rocket_punch') titanShockwave(this.x, this.y, this.shooter, null);
            }
            break;
        }
        if (this.type === 'football' && this.bounces > 3) {
            groundBalls.push({ x: this.x, y: this.y });
            this.done = true;
        }
    }

    draw() {
        // Tiros de energia: um risco brilhante na direção do voo
        const bolts = {
            mamba_shot: { color: '#6dff8a', length: 18, width: 3 },
            nail: { color: '#cfd6e6', length: 10, width: 2 },
            turret_shot: { color: '#3ff6ff', length: 12, width: 3 },
            pistol_shot: { color: '#ff4fa3', length: 11, width: 3 },
            sina_bullet: { color: '#ffd23f', length: 14, width: 3 },
            robot_shot: { color: '#ff3b3b', length: 12, width: 3 },
        };
        if (this.type === 'shark') {
            // Tubarão voando: o emoji olha para a esquerda, então espelha quando vai para a direita
            ctx.save();
            ctx.translate(this.x, this.y - 30);
            if (this.vx > 0) ctx.scale(-1, 1);
            ctx.rotate(Math.atan2(this.vy, Math.abs(this.vx)) * (this.vx > 0 ? -1 : 1));
            ctx.font = '40px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('🦈', 0, 0);
            ctx.restore();
            return;
        }
        if (this.type === 'web') {
            // Bolinha de teia: círculo branco com fios saindo
            ctx.save();
            ctx.translate(this.x, this.y - 30);
            ctx.rotate(this.life * 0.3);
            ctx.strokeStyle = 'rgba(232, 251, 255, 0.9)';
            ctx.lineWidth = 1.5;
            for (let i = 0; i < 6; i++) {
                const a = (i / 6) * Math.PI * 2;
                ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 10, Math.sin(a) * 10); ctx.stroke();
            }
            ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.stroke();
            ctx.restore();
            return;
        }
        const bolt = !this.trailFx && bolts[this.type]; // com o efeito da pixelfx, o risco antigo não aparece
        if (bolt) {
            const dir = normalize(this.vx, this.vy);
            ctx.save();
            ctx.strokeStyle = bolt.color;
            ctx.globalAlpha = 0.35;
            ctx.lineWidth = bolt.width * 3;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(this.x - dir.x * bolt.length, this.y - 30 - dir.y * bolt.length);
            ctx.lineTo(this.x, this.y - 30);
            ctx.stroke();
            ctx.globalAlpha = 1;
            ctx.lineWidth = bolt.width;
            ctx.stroke();
            ctx.restore();
            return;
        }

        const size = this.type === 'pumpkin' ? 44 : this.type === 'fenris_blade' ? 22 : 30;
        ctx.save();
        ctx.translate(this.x, this.y - 30);
        ctx.font = `${size}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        if (this.type === 'rocket_punch') {
            // O emoji do foguete aponta para cima-direita; gira para a direção do voo
            ctx.rotate(Math.atan2(this.vy, this.vx) + Math.PI / 4);
            ctx.fillText('🚀', 0, 0);
        } else if (this.type === 'pumpkin') {
            ctx.fillText('🎃', 0, 0);
        } else if (this.type === 'tornado') {
            ctx.fillText('🌪️', 0, 0);
        } else if (this.type === 'football') {
            ctx.fillText('⚽️', 0, 0);
        } else if (this.type === 'fenris_blade') {
            ctx.fillText('💥', 0, 0);
        }
        ctx.restore();
    }
}

// Poeirinha no chão a cada passo
function spawnStepDust(fighter) {
    for (let i = 0; i < 3; i++) {
        const p = new Particle(fighter.x + (Math.random() - 0.5) * 14, fighter.y - 2, 'rgba(190, 180, 215, 0.5)', 0,
            { x: -fighter.moveX * 0.15 + (Math.random() - 0.5) * 0.6, y: -Math.random() * 0.5 });
        p.radius = 1.5 + Math.random() * 1.5;
        p.life = 45;
        particles.push(p);
    }
}

// Número que sobe e some (ex.: "+60" verde na cura)
class FloatingText {
    constructor(x, y, text, color) {
        this.x = x + (Math.random() - 0.5) * 16;
        this.y = y;
        this.text = text;
        this.color = color;
        this.life = 50;
    }

    update() {
        this.y -= 0.7;
        this.life--;
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = Math.max(0, this.life / 50);
        ctx.font = 'bold 14px Orbitron, sans-serif';
        ctx.textAlign = 'center';
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#0a0a14';
        ctx.strokeText(this.text, this.x, this.y);
        ctx.fillStyle = this.color;
        ctx.fillText(this.text, this.x, this.y);
        ctx.restore();
    }
}

function createParticleEffect(fighter, type, extraParams = {}) {
    if (type === 'special' && fighter.characterType === 'titan') {
        for (let i = 0; i < 15; i++) particles.push(new Particle(fighter.x, fighter.chestY, 'rgba(255, 100, 0, 0.8)', 0));
    } else if (type === 'ground_explosion') {
        const count = extraParams.count || 20;
        for (let i = 0; i < count; i++) {
            particles.push(new Particle(
                extraParams.x + (Math.random() - 0.5) * 40,
                extraParams.y,
                'hades_fire',
                0,
                { x: (Math.random() - 0.5) * 2, y: -(Math.random() * 5 + 2) }
            ));
        }
    } else if (type === 'dash_fire') {
        particles.push(new Particle(fighter.x, fighter.chestY, 'red', 0, { x: -fighter.dashDir.x * 3, y: -fighter.dashDir.y * 3 + (Math.random() - 0.5) * 2 }));
    } else if (type === 'kenji_punch') {
        const count = extraParams.count || 1;
        for (let i = 0; i < count; i++) {
            particles.push(new Particle(extraParams.x, extraParams.y, 'kenji_star', 0, { x: (Math.random() - 0.5) * 4, y: (Math.random() - 0.5) * 4 }));
        }
    } else if (type === 'sword_slash') {
        particles.push(new Particle(fighter.x, fighter.chestY, '#c0c0c0', 0, { x: fighter.dashDir.x * 4, y: fighter.dashDir.y * 4 + (Math.random() - 0.5) * 3 }));
    }
}

class Particle {
    constructor(x, y, color, direction, customVelocity) {
        this.position = { x, y };
        this.velocity = customVelocity || {
            x: (Math.random() - 0.5) * 6,
            y: (Math.random() - 0.5) * 6
        };
        this.radius = Math.random() * 3 + 1.5;
        this.color = color;
        this.life = 100;
    }

    draw() {
        if (this.color === 'hades_fire') {
            ctx.font = `${Math.round(this.radius * 5)}px sans-serif`;
            ctx.fillText('🔥', this.position.x, this.position.y);
        } else if (this.color === 'kenji_star') {
            ctx.font = `${Math.round(this.radius * 4)}px sans-serif`;
            ctx.fillText('✨', this.position.x, this.position.y);
        } else {
            ctx.beginPath();
            ctx.arc(this.position.x, this.position.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
        }
    }

    update() {
        this.position.x += this.velocity.x;
        this.position.y += this.velocity.y;
        this.life -= 3;
    }
}

function updateProjectiles() {
    for (const projectile of projectiles) {
        if (timeFrozen(projectile.shooter)) continue; // tiro inimigo no Cronodrive da Vex: quase parado
        projectile.update();
        // Distrito: a abóbora que bateu na parede, num obstáculo ou chegou ao fim do voo explode ali mesmo
        if (projectile.type === 'pumpkin' && projectile.done && match.district) { pumpkinExplode(projectile); continue; }
        if (projectile.done || projectile.isReturning) continue;
        if (blockedByShield(projectile)) {
            if (projectile.type === 'football') projectile.isReturning = true;
            else projectile.done = true;
            if (projectile.type === 'pumpkin') projectile.exploded = true; // o escudo segura a abóbora inteira
            continue;
        }
        if (projectile.type === 'shark') { sharkBite(projectile); continue; }
        const target = enemiesOf(projectile.shooter).find(enemy =>
            !enemy.isInsideOpponent && distance(projectile, enemy) < projectile.radius + enemy.radius + 4);
        if (!target) continue;
        // Tiro da torreta conta como do Gear (barra do Zarek, maldição etc.)
        const attacker = projectile.shooter.isTurret ? projectile.shooter.owner : projectile.shooter;

        // Abóbora do Jack no Distrito: explode em área ao encostar em alguém (no PvP acerta só o alvo, lá embaixo)
        if (projectile.type === 'pumpkin' && match.district) { pumpkinExplode(projectile); continue; }

        if (projectile.type === 'mamba_shot') {
            const defended = target.takeDamage(projectile.damage, {}, attacker);
            if (!defended) spawnProjectileHitFx(projectile, target);
            else tessaCatchShot(target, attacker); // Bastidor da Tessa: o tiro fica preso no tecido
            // 20% de chance de envenenar
            if (!defended && Math.random() < MAMBA_POISON_CHANCE) target.applyPoison(1);
            projectile.done = true;
            continue;
        }

        const dir = normalize(projectile.vx, projectile.vy);
        if (projectile.type === 'tornado' && !target.isDefending) {
            // Tornado: prende o alvo no ar, Kaze aparece atrás dele e corta
            const shooter = projectile.shooter;
            target.isParalyzed = true;
            target.paralysisTimer = Math.max(target.paralysisTimer, 30);
            target.vz = 8;
            shooter.x = target.x - dir.x * (target.radius + shooter.radius + 6);
            shooter.y = target.y - dir.y * (target.radius + shooter.radius + 6);
            setTimeout(() => {
                if (gameState !== 'FIGHT') return;
                target.takeDamage(projectile.damage, {}, shooter);
            }, 500);
            projectile.done = true;
            continue;
        }

        const defended = target.takeDamage(projectile.damage, {}, attacker);
        if (!defended) spawnProjectileHitFx(projectile, target);
        else tessaCatchShot(target, attacker); // Bastidor da Tessa: o tiro fica preso no tecido
        // Teia do Weaver: gruda e deixa o alvo lento
        if (projectile.type === 'web' && !defended) target.slowTimer = WEB_SLOW_DURATION;
        // Roxy: cada acerto aumenta a adrenalina (atira mais rápido)
        if (projectile.type === 'pistol_shot' && !defended) {
            attacker.adrenaline = Math.min(1, attacker.adrenaline + ROXY_ADRENALINE_PER_HIT);
            attacker.adrenalineTimer = ROXY_ADRENALINE_HOLD;
        }
        // Soco-foguete do Titan: empurra e atordoa por 0,3 s (se não for bloqueado)
        if (projectile.type === 'rocket_punch') titanShockwave(target.x, target.y, projectile.shooter, target);
        if (projectile.type === 'rocket_punch' && window.pixelFx) pixelFx.spawn('crit-hit', { x: target.x, y: target.y, flip: projectile.vx < 0, height: Math.round((target.y - target.chestY) / 2), palette: 'fire' });
        if (projectile.type === 'rocket_punch' && !defended) {
            target.push(dir, 12);
            target.isParalyzed = true;
            target.paralysisTimer = Math.max(target.paralysisTimer, 18);
        }
        if (projectile.type === 'pumpkin') {
            sfx.play('explosion');
            target.applyCurse(projectile.shooter);
        }
        if (projectile.type === 'football') {
            projectile.isReturning = true;
        } else {
            projectile.done = true;
        }
    }
    projectiles = projectiles.filter(p => !p.done);

    // Craque recolhe bolas paradas no chão
    for (const ball of groundBalls) {
        const craque = fighters.find(f => alive(f) && f.characterType === 'craque' && f.ballCount < f.maxBallCount && distance(f, ball) < f.radius + 12);
        if (craque) { craque.ballCount++; ball.taken = true; }
    }
    groundBalls = groundBalls.filter(b => !b.taken);
}

// Abóbora do Jack no Distrito: explode em área, acertando e amaldiçoando todos os inimigos dentro do raio
function pumpkinExplode(pumpkin) {
    pumpkin.done = true;
    if (pumpkin.exploded) return;
    pumpkin.exploded = true;
    const jack = pumpkin.shooter;
    for (const enemy of enemiesOf(jack)) {
        if (!alive(enemy) || enemy.isInsideOpponent) continue;
        if (Math.hypot(enemy.x - pumpkin.x, enemy.y - pumpkin.y) > JACK_PUMPKIN_RADIUS + enemy.radius) continue;
        const defended = enemy.takeDamage(JACK_PUMPKIN_DAMAGE, { sound: 'hit_heavy' }, jack);
        enemy.applyCurse(jack);
        if (!defended) enemy.push(normalize(enemy.x - pumpkin.x, enemy.y - pumpkin.y), 7);
    }
    sfx.play('explosion');
    shockwaves.push({ x: pumpkin.x, y: pumpkin.y, life: 20, radius: JACK_PUMPKIN_RADIUS });
    createParticleEffect(null, 'ground_explosion', { x: pumpkin.x, y: pumpkin.y, count: 24 });
    for (let i = 0; i < 14; i++) {
        const a = Math.random() * Math.PI * 2, s = 2 + Math.random() * 4;
        particles.push(new Particle(pumpkin.x, pumpkin.y - 24, i % 3 ? '#ff8a1f' : '#7cff4a', 0, { x: Math.cos(a) * s, y: Math.sin(a) * s * 0.6 - 1.5 }));
    }
    if (window.pixelFx) pixelFx.spawn('fire-ring', { x: pumpkin.x, y: pumpkin.y, reach: Math.round(JACK_PUMPKIN_RADIUS / 2), seed: Math.floor(Math.random() * 1000) });
}

// Tubarão da Sina: atravessa todos no caminho, mordendo e empurrando cada um uma vez
function sharkBite(shark) {
    const dir = normalize(shark.vx, shark.vy);
    for (const enemy of enemiesOf(shark.shooter)) {
        if (enemy.isInsideOpponent || shark.hits.has(enemy)) continue;
        if (distance(shark, enemy) >= shark.radius + enemy.radius + 4) continue;
        shark.hits.add(enemy);
        const defended = enemy.takeDamage(shark.damage, { sound: 'hit_heavy' }, shark.shooter);
        enemy.push(dir, defended ? 4 : 10);
        sfx.play('chomp');
        for (let i = 0; i < 8; i++) particles.push(new Particle(enemy.x, enemy.chestY, i % 2 ? '#6ec8ff' : '#e8fbff', 0, { x: dir.x * 3 + (Math.random() - 0.5) * 3, y: (Math.random() - 0.5) * 3 }));
        // A mordida espirra água para todo lado (pixelfx)
        if (window.pixelFx) pixelFx.spawn('splash', { x: enemy.x, y: enemy.y, stone: false, scale: 1.5, seed: Math.floor(Math.random() * 1000) });
    }
}

// Barco de água da Sina: sombra e onda no chão durante o aviso; depois cai atingindo todos na área
function updateSinaBoats() {
    for (const boat of sinaBoats) {
        if (boat.timer > 0) {
            if (--boat.timer > 0) continue;
            const owner = boat.owner;
            for (const enemy of fighters) {
                if (!alive(enemy) || enemy.team === owner.team || enemy.isInsideOpponent) continue;
                const d = Math.hypot(enemy.x - boat.x, enemy.y - boat.y);
                if (d > SINA_BOAT_RADIUS + enemy.radius) continue;
                enemy.takeDamage(SINA_BOAT_DAMAGE, { unblockable: true, sound: 'hit_heavy' }, owner);
                enemy.isParalyzed = true;
                enemy.paralysisTimer = Math.max(enemy.paralysisTimer, SINA_BOAT_STUN);
                enemy.push(d > 0 ? { x: (enemy.x - boat.x) / d, y: (enemy.y - boat.y) / d } : { x: 1, y: 0 }, 7);
            }
            turrets.filter(t => t.team !== owner.team && !t.done && Math.hypot(t.x - boat.x, t.y - boat.y) < SINA_BOAT_RADIUS + t.radius)
                .forEach(t => t.destroy(true));
            for (const box of obstacles.filter(o => o.hp !== undefined)) {
                if (circleHitsObstacle(boat.x, boat.y, SINA_BOAT_RADIUS, box)) damageBox(box, 999);
            }
            for (let i = 0; i < 46; i++) {
                const a = Math.random() * Math.PI * 2, speed = 2 + Math.random() * 5;
                particles.push(new Particle(boat.x + Math.cos(a) * 20, boat.y - 10, i % 3 ? '#5ab8ff' : '#e8fbff', 0, { x: Math.cos(a) * speed, y: Math.sin(a) * speed * 0.6 - 2 }));
            }
            screenShake = Math.max(screenShake, 12);
            sfx.play('sina_boat');
            boat.splash = 24;
            // O barco explode em água: um respingo enorme e duas ondas quebrando para os lados (pixelfx)
            if (window.pixelFx) {
                const seed = Math.floor(Math.random() * 1000);
                pixelFx.spawn('splash', { x: boat.x, y: boat.y, stone: false, scale: 3, seed });
                for (const flip of [false, true]) pixelFx.spawn('wave-crash', { x: boat.x + (flip ? -1 : 1) * SINA_BOAT_RADIUS * 0.6, y: boat.y + 8, flip, scale: 1.6, advance: 0.9, seed: seed + (flip ? 1 : 2) });
            }
        } else if (boat.splash > 0) {
            boat.splash--;
        }
    }
    sinaBoats = sinaBoats.filter(b => b.timer > 0 || b.splash > 0);
}

// Bola da enterrada do Coleone: desce do alto até a cesta e explode em área ao bater no chão
function updateColeoneBalls() {
    for (const ball of coleoneBalls) {
        // Primeiro voa até em cima do aro (com um arco), depois cai por dentro da rede até o chão
        const p = ++ball.t / COLEONE_BALL_FALL;
        const RIM = 150, split = 0.6;
        if (p < split) {
            const q = p / split;
            ball.x = ball.x0 + (ball.tx - ball.x0) * q;
            ball.y = ball.y0 + (ball.ty - ball.y0) * q;
            ball.z = ball.z0 + (RIM + 20 - ball.z0) * q + Math.sin(q * Math.PI) * 50;
        } else {
            const q = (p - split) / (1 - split);
            ball.x = ball.tx;
            ball.y = ball.ty;
            ball.z = (RIM + 20) * (1 - q * q); // acelera caindo
        }
        if (ball.t < COLEONE_BALL_FALL) continue;
        const owner = ball.owner;
        for (const enemy of fighters) {
            if (!alive(enemy) || enemy.team === owner.team || enemy.isInsideOpponent || enemy.heldBy) continue;
            const d = Math.hypot(enemy.x - ball.tx, enemy.y - ball.ty);
            if (d > COLEONE_SLAM_RADIUS + enemy.radius) continue;
            const defended = enemy.takeDamage(COLEONE_BALL_DAMAGE, { sound: 'hit_heavy' }, owner);
            enemy.push(d > 0 ? { x: (enemy.x - ball.tx) / d, y: (enemy.y - ball.ty) / d } : { x: 1, y: 0 }, defended ? 4 : 9);
        }
        for (const box of obstacles.filter(o => o.hp !== undefined)) {
            if (circleHitsObstacle(ball.tx, ball.ty, COLEONE_SLAM_RADIUS * 0.6, box)) damageBox(box, 40);
        }
        shockwaves.push({ x: ball.tx, y: ball.ty, life: 20, radius: COLEONE_SLAM_RADIUS });
        // A bola enterrada explode no chão (pixelfx)
        if (window.pixelFx) pixelFx.spawn('ground-slam', { x: ball.tx, y: ball.ty, palette: 'ember', reach: Math.round(COLEONE_SLAM_RADIUS / 2), seed: Math.floor(Math.random() * 1000) });
        for (let i = 0; i < 22; i++) {
            const a = Math.random() * Math.PI * 2, speed = 2 + Math.random() * 4;
            particles.push(new Particle(ball.tx, ball.ty - 6, i % 3 ? '#ff7a1a' : '#f4f6fb', 0, { x: Math.cos(a) * speed, y: Math.sin(a) * speed * 0.6 - 2 }));
        }
        floatingTexts.push(new FloatingText(ball.tx, ball.ty - 70, 'SWISH!', '#ff7a1a'));
        screenShake = Math.max(screenShake, 9);
        if (owner.dunkHoop) owner.dunkHoop.slam = owner.dunkHoop.life = 30; // a rede balança
        sfx.play('coleone_dunk');
        ball.done = true;
    }
    coleoneBalls = coleoneBalls.filter(b => !b.done);
}

// Drible do Coleone andando: a bola desce da mão, quica no chão entre as pernas e sobe na outra mão
// (uma troca de mão a cada 3 passos, ~0,4 s andando). Posições na grade 64x64 do sprite.
const DRIBBLE_FRONT = { x: 47, y: 44 }, DRIBBLE_BACK = { x: 13, y: 43 }, DRIBBLE_FLOOR = { x: 31, y: 57 };
const DRIBBLE_CYCLE = 12; // fases de caminhada para ida e volta
function coleoneDribble(f) {
    const u = (f.walkPhase % DRIBBLE_CYCLE) / DRIBBLE_CYCLE;
    const [from, to] = u < 0.5 ? [DRIBBLE_FRONT, DRIBBLE_BACK] : [DRIBBLE_BACK, DRIBBLE_FRONT];
    const s = (u % 0.5) * 2;
    let x, y;
    if (s < 0.5) {
        const t = s * 2; // descendo, cada vez mais rápido
        x = from.x + (DRIBBLE_FLOOR.x - from.x) * t;
        y = from.y + (DRIBBLE_FLOOR.y - from.y) * t * t;
    } else {
        const t = (s - 0.5) * 2; // subindo, freando até a mão
        x = DRIBBLE_FLOOR.x + (to.x - DRIBBLE_FLOOR.x) * t;
        y = DRIBBLE_FLOOR.y - (DRIBBLE_FLOOR.y - to.y) * (1 - (1 - t) * (1 - t));
    }
    // Cruza na frente, entre os pés; do lado da mão de trás fica escondida atrás do corpo
    return { x, y, behind: x < 22 };
}

// Desenhada no espaço do sprite (já virado para o lado certo): grade 64 -> altura do lutador
function drawDribbleBall(f, d) {
    const g = f.height / 64;
    const px = -f.height / 2 + d.x * g, py = -f.height + d.y * g, r = 6 * g;
    const floorY = -f.height + 63 * g, lift = (floorY - py) / f.height;
    ctx.save();
    ctx.fillStyle = `rgba(5, 0, 15, ${0.4 - lift})`;
    ctx.beginPath();
    ctx.ellipse(px, floorY, r * (1 - lift), r * 0.35, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.translate(px, py);
    ctx.rotate(f.walkPhase * 0.6);
    ctx.fillStyle = '#e0661c';
    ctx.strokeStyle = '#3a1a0a';
    ctx.lineWidth = Math.max(1, g * 0.9);
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f08a3a';
    ctx.beginPath(); ctx.arc(-r * 0.3, -r * 0.3, r * 0.45, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-r, 0); ctx.lineTo(r, 0);
    ctx.moveTo(0, -r); ctx.lineTo(0, r);
    ctx.stroke();
    ctx.restore();
}

function drawColeoneBall(ball) {
    ctx.save();
    ctx.fillStyle = 'rgba(5, 0, 15, 0.45)';
    ctx.beginPath();
    ctx.ellipse(ball.x, ball.y, 9, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
    const y = ball.y - ball.z;
    ctx.translate(ball.x, y);
    ctx.rotate(ball.t * 0.5);
    ctx.fillStyle = '#e0661c';
    ctx.strokeStyle = '#3a1a0a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-10, 0); ctx.lineTo(10, 0);
    ctx.moveTo(0, -10); ctx.lineTo(0, 10);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-13, 0, 9, -0.75, 0.75);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(13, 0, 9, Math.PI - 0.75, Math.PI + 0.75);
    ctx.stroke();
    ctx.restore();
}

// Por baixo dos lutadores: área do impacto enchendo e, depois, a onda se espalhando
function drawSinaBoatShadows() {
    for (const boat of sinaBoats) {
        ctx.save();
        if (boat.timer > 0) {
            const progress = 1 - boat.timer / SINA_BOAT_WARNING;
            ctx.fillStyle = `rgba(30, 120, 255, ${0.12 + progress * 0.22})`;
            ctx.beginPath();
            ctx.arc(boat.x, boat.y, SINA_BOAT_RADIUS, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = 'rgba(140, 210, 255, 0.9)';
            ctx.lineWidth = 2;
            ctx.setLineDash([10, 6]);
            ctx.lineDashOffset = -Date.now() / 30;
            ctx.stroke();
            ctx.setLineDash([]);
            // Sombra do barco crescendo conforme ele se aproxima
            ctx.fillStyle = `rgba(5, 10, 40, ${0.25 + progress * 0.3})`;
            ctx.beginPath();
            ctx.ellipse(boat.x, boat.y, 60 * (0.4 + progress * 0.6), 18 * (0.4 + progress * 0.6), 0, 0, Math.PI * 2);
            ctx.fill();
        } else {
            const progress = 1 - boat.splash / 24;
            ctx.strokeStyle = `rgba(120, 200, 255, ${1 - progress})`;
            ctx.lineWidth = 6 - progress * 4;
            ctx.beginPath();
            ctx.arc(boat.x, boat.y, SINA_BOAT_RADIUS * (0.6 + progress * 0.6), 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = `rgba(60, 160, 255, ${0.35 * (1 - progress)})`;
            ctx.fill();
        }
        ctx.restore();
    }
}

// Por cima de tudo: o barco feito de água caindo do céu
function drawSinaBoatShips() {
    for (const boat of sinaBoats) {
        if (boat.timer <= 0) continue;
        const progress = 1 - boat.timer / SINA_BOAT_WARNING;
        const scale = 0.7 + progress * 0.6;
        ctx.save();
        ctx.translate(boat.x, boat.y - 24 - (1 - progress) ** 2 * 300);
        ctx.scale(scale, scale);
        ctx.globalAlpha = 0.85;
        ctx.lineJoin = 'round';
        ctx.strokeStyle = '#d8f2ff';
        ctx.lineWidth = 2;
        // Vela e mastro
        ctx.fillStyle = 'rgba(150, 215, 255, 0.85)';
        ctx.beginPath(); ctx.moveTo(4, -62); ctx.lineTo(4, -12); ctx.lineTo(40, -16); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-2, -58); ctx.lineTo(-2, -14); ctx.lineTo(-30, -18); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#9fdcff';
        ctx.fillRect(-1, -70, 4, 62);
        // Casco
        ctx.fillStyle = 'rgba(40, 140, 255, 0.9)';
        ctx.beginPath(); ctx.moveTo(-54, -10); ctx.lineTo(54, -10); ctx.lineTo(38, 14); ctx.lineTo(-38, 14); ctx.closePath(); ctx.fill(); ctx.stroke();
        // Espuma pingando do casco
        ctx.fillStyle = '#e8fbff';
        for (let i = -3; i <= 3; i++) {
            ctx.beginPath();
            ctx.arc(i * 12, 16 + Math.sin(Date.now() / 90 + i) * 3, 3, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }
}

// Roleta da Sina em cima da cabeça: fatias do tamanho de cada chance, ponteiro em cima
const SINA_SLICE_STYLE = { pistol: { color: '#ffb81f', icon: '🔫' }, shark: { color: '#3fb6ff', icon: '🦈' }, boat: { color: '#2448ff', icon: '🌊' } };
function drawSinaRoulette(sina) {
    if (!sina.sinaSlices || (sina.sinaSpinTimer <= 0 && sina.sinaResultTimer <= 0)) return;
    const spinning = sina.sinaSpinTimer > 0;
    const t = 1 - sina.sinaSpinTimer / SINA_SPIN_FRAMES;
    const angle = spinning ? sina.sinaSpinFinal * (1 - (1 - t) ** 3) : sina.sinaSpinFinal; // desacelera até parar
    const r = spinning ? 26 : 28 + Math.sin(sina.sinaResultTimer / 3) * 1.5;
    const cx = sina.x, cy = sina.y - sina.z - sina.height - 44;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = 'rgba(10, 5, 20, 0.85)';
    ctx.beginPath(); ctx.arc(0, 0, r + 4, 0, Math.PI * 2); ctx.fill();
    for (const slice of sina.sinaSlices) {
        const style = SINA_SLICE_STYLE[slice.type];
        const won = !spinning && slice.type === sina.sinaResult;
        ctx.fillStyle = style.color;
        ctx.globalAlpha = spinning || won ? 1 : 0.35;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, r, slice.from + angle, slice.to + angle);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#1a1024';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        // Ícone da fatia (só se couber)
        if (slice.to - slice.from > 0.5) {
            const mid = (slice.from + slice.to) / 2 + angle;
            ctx.font = '12px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(style.icon, Math.cos(mid) * r * 0.6, Math.sin(mid) * r * 0.6);
        }
    }
    ctx.globalAlpha = 1;
    ctx.strokeStyle = '#ffd23f';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(0, 0, r + 2, 0, Math.PI * 2); ctx.stroke();
    // Ponteiro
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.moveTo(-5, -r - 8); ctx.lineTo(5, -r - 8); ctx.lineTo(0, -r + 2); ctx.closePath(); ctx.fill();
    // Resultado em destaque
    if (!spinning) {
        ctx.font = '32px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(SINA_SLICE_STYLE[sina.sinaResult].icon, 0, 0);
    }
    ctx.restore();
}

// Distância de um ponto até o segmento da Muralha
function distanceToWall(x, y, w) {
    const dx = w.x2 - w.x1, dy = w.y2 - w.y1;
    const t = Math.max(0, Math.min(1, ((x - w.x1) * dx + (y - w.y1) * dy) / (dx * dx + dy * dy)));
    return Math.hypot(x - (w.x1 + dx * t), y - (w.y1 + dy * t));
}

// Tiro inimigo bateu no escudo levantado de um Aegis ou numa Muralha?
function blockedByShield(projectile) {
    const team = projectile.shooter.team;
    const spark = color => {
        for (let i = 0; i < 5; i++) particles.push(new Particle(projectile.x, projectile.y, color, 0, { x: (Math.random() - 0.5) * 4, y: (Math.random() - 0.5) * 4 }));
        sfx.play('block');
        // O tiro bate no escudo de energia e espirra de volta (pixelfx)
        if (window.pixelFx) pixelFx.spawn('hit-spark', { x: projectile.x, y: projectile.y + 10, height: 5, flip: projectile.vx > 0, palette: 'electric', scale: 1.5, seed: Math.floor(Math.random() * 1000) });
    };
    for (const wall of walls) {
        if (wall.team !== team && distanceToWall(projectile.x, projectile.y, wall) < projectile.radius + 6) { spark('#7fd0ff'); return true; }
    }
    for (const b of fighters) {
        if (!alive(b) || b.team === team || b.characterType !== 'aegis' || !b.isDefending) continue;
        const dx = projectile.x - b.x, dy = projectile.y - b.y, d = Math.hypot(dx, dy);
        if (d < b.radius + AEGIS_SHIELD_REACH && d > 0 && (dx * b.aim.x + dy * b.aim.y) / d > 0.2) { spark('#7fd0ff'); return true; }
    }
    return false;
}

// Muralhas: duram alguns segundos e deixam lentos os inimigos encostados nelas
function updateWalls() {
    for (const wall of walls) {
        wall.life--;
        for (const enemy of fighters) {
            if (!alive(enemy) || enemy.team === wall.team || enemy.isInsideOpponent) continue;
            if (distanceToWall(enemy.x, enemy.y, wall) >= enemy.radius + 24) continue;
            enemy.slowTimer = Math.max(enemy.slowTimer, 10);
            if (wall.life % 30 === 0) enemy.takeDamage(AEGIS_WALL_TICK_DAMAGE, { unblockable: true, sound: 'hit' }, wall.owner);
        }
    }
    walls = walls.filter(w => w.life > 0);
}

function drawWalls() {
    for (const wall of walls) {
        const fade = Math.min(1, wall.life / 30);
        ctx.save();
        ctx.lineCap = 'round';
        ctx.shadowColor = '#3fa8ff';
        ctx.shadowBlur = 14;
        ctx.strokeStyle = `rgba(80, 170, 255, ${0.35 * fade})`;
        ctx.lineWidth = 16;
        ctx.beginPath(); ctx.moveTo(wall.x1, wall.y1); ctx.lineTo(wall.x2, wall.y2); ctx.stroke();
        ctx.strokeStyle = `rgba(200, 235, 255, ${0.9 * fade})`;
        ctx.lineWidth = 3;
        ctx.setLineDash([10, 6]);
        ctx.lineDashOffset = -Date.now() / 30;
        ctx.beginPath(); ctx.moveTo(wall.x1, wall.y1 - 18); ctx.lineTo(wall.x2, wall.y2 - 18); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(wall.x1, wall.y1); ctx.lineTo(wall.x2, wall.y2); ctx.stroke();
        ctx.restore();
    }
}

// Corte Devastador do Bershow: uma faixa de corte vermelha e branca que some rápido
// Golpe corpo a corpo com efeito da pixelfx (MELEE_FX no config.js): sai do pé de quem bate, virado para
// onde ele olha e um pouco inclinado para a mira (para cima ou para baixo)
function meleeFxFor(fighter, type) {
    const table = window.pixelFx && MELEE_FX[fighter.characterType];
    if (!table) return null;
    const byForm = table.forms && fighter.zarekForm ? table.forms[fighter.zarekForm] : null;
    let fx = (byForm && byForm[type]) || table[type];
    if (fx && fx.combo && fighter.consecutivePunchCounter >= fx.combo.at) fx = fx.combo;
    return fx || null;
}

function spawnMeleeFx(fighter, type) {
    const fx = meleeFxFor(fighter, type);
    if (!fx || fx.on === 'hit') return; // socos: o efeito sai no impacto (spawnHitFx)
    const { id, on, combo, ...options } = fx;
    const tilt = Math.max(-0.45, Math.min(0.45, Math.atan2(fighter.aim.y, Math.abs(fighter.aim.x) || 0.001) * 0.4));
    pixelFx.spawn(id, { ...options, x: fighter.x, y: fighter.y - fighter.z, flip: fighter.facing < 0, angle: tilt, seed: Math.floor(Math.random() * 1000) });
}

// Soco que acertou: o efeito nasce no pé do alvo, com o estalo na altura do peito, virado no sentido da pancada
function spawnHitFx(attacker, target) {
    const fx = meleeFxFor(attacker, attacker.attackType);
    if (!fx || fx.on !== 'hit') return;
    const { id, on, combo, ...options } = fx;
    pixelFx.spawn(id, { height: Math.round((target.y - target.chestY) / 2), ...options, x: target.x, y: target.y - target.z, flip: attacker.x > target.x, seed: Math.floor(Math.random() * 1000) });
}

// Tiro que acertou (PROJECTILE_FX no config.js): estalo no alvo, no sentido do tiro
function spawnProjectileHitFx(projectile, target) {
    const fx = window.pixelFx && PROJECTILE_FX[projectile.type];
    if (!fx) return;
    const { id, ...options } = fx;
    pixelFx.spawn(id, { height: Math.round((target.y - target.chestY) / 2), ...options, x: target.x, y: target.y - target.z, flip: projectile.vx < 0, seed: Math.floor(Math.random() * 1000) });
}

// Clarão no cano da arma (MUZZLE_FX), na altura do peito, virado para onde o tiro vai
function spawnMuzzleFx(shooter, dir) {
    const fx = window.pixelFx && MUZZLE_FX[shooter.characterType];
    if (!fx) return;
    const scale = fx.scale || 2, tilt = Math.max(-0.5, Math.min(0.5, Math.atan2(dir.y, Math.abs(dir.x) || 0.001)));
    pixelFx.spawn('muzzle-pistol', { ...fx, x: shooter.x + Math.sign(dir.x || 1) * 14, y: shooter.y - shooter.z, height: Math.round((shooter.y - shooter.chestY) / scale), flip: dir.x < 0, angle: tilt, seed: Math.floor(Math.random() * 1000) });
}

// Silhueta para os efeitos que envolvem o corpo (fogo, veneno, maldição, choque). Os efeitos crescem junto com o
// corpo, e nos chefes (bem mais altos e "cheios") ficavam enormes e pesados: até 5 ms por quadro cada, e com três ao
// mesmo tempo o jogo engasgava. Acima de FX_ACTOR_MAX usa a silhueta no tamanho de um lutador, no meio do corpo.
const FX_ACTOR_MAX = 64;
function fxActor(f) {
    return pixelFx.actorOf(f.height > FX_ACTOR_MAX ? { characterType: f.characterType, height: FX_ACTOR_MAX } : f);
}
// Onde fica o "pé" desse efeito: no lutador, o pé dele; no chefe, abaixo do peito (a silhueta menor fica no meio do corpo)
function fxFeetY(f) {
    return f.height > FX_ACTOR_MAX ? f.chestY + FX_ACTOR_MAX / 2 : f.y - f.z;
}

// Efeito que segue um lutador (o pé dele) enquanto dura
function followFighter(fighter) {
    return e => { e.x = fighter.x; e.y = fighter.y - fighter.z; e.flip = fighter.facing < 0; };
}

// Efeitos que acompanham o corpo enquanto um estado dura (pixelfx): fogo, maldição do Jack, veneno da Mamba
const STATUS_FX = [
    { id: 'burning', key: 'burnFx', on: f => f.burnDuration > 0 },
    { id: 'cursed', key: 'curseFx', on: f => f.curseDuration > 0 },
    { id: 'poisoned', key: 'poisonFx', on: f => f.poisonStacks > 0 },
];
function syncStatusFx(fighter) {
    if (!window.pixelFx) return;
    for (const status of STATUS_FX) {
        // Chefes e torres: o dano do status continua, mas sem o efeito em volta do corpo (criar e desenhar vários
        // ao mesmo tempo engasgava o jogo; as partículas de cada tique de dano já mostram o status)
        const active = alive(fighter) && status.on(fighter) && !fighter.isBoss && !fighter.isPylon && !fighter.isMob; // muitos inimigos pegando fogo pesaria
        if (active && !fighter[status.key]) {
            fighter[status.key] = pixelFx.spawn(status.id, {
                x: fighter.x, y: fighter.y, scale: 1, actor: fxActor(fighter), seed: Math.floor(Math.random() * 1000),
                follow: e => { e.x = fighter.x; e.y = fxFeetY(fighter); e.flip = fighter.facing < 0; },
            });
        } else if (!active && fighter[status.key]) {
            fighter[status.key].stop();
            fighter[status.key] = null;
        }
    }
}

// Tribunal do Cangeras: sala escurece, holofote no juiz e no réu, martelo batendo no meio e a sentença no papel
function drawCourt(c) {
    const W = WORLD_W, H = WORLD_H, cx = W / 2, cy = H / 2;
    const fade = Math.min(1, c.t / 20);
    const done = c.knocks >= 3;
    ctx.save();
    ctx.fillStyle = `rgba(22, 12, 4, ${0.7 * fade})`;
    ctx.fillRect(0, 0, W, H);
    // Holofotes: dourado no Cangeras, vermelho no réu (os dois são redesenhados por cima do escuro)
    for (const [f, rgb] of [[c.judge, '255, 210, 120'], [c.accused, '255, 80, 80']]) {
        if (!alive(f)) continue;
        const light = ctx.createRadialGradient(f.x, f.y - 20, 6, f.x, f.y - 20, 90);
        light.addColorStop(0, `rgba(${rgb}, ${0.35 * fade})`);
        light.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = light;
        ctx.beginPath(); ctx.arc(f.x, f.y - 20, 90, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `rgba(${rgb}, ${0.25 * fade})`;
        ctx.beginPath(); ctx.ellipse(f.x, f.y, 38, 12, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    for (const f of [c.judge, c.accused]) if (alive(f)) f.draw();

    ctx.save();
    ctx.globalAlpha = fade;
    ctx.textAlign = 'center';
    // Título
    ctx.font = 'bold 40px Orbitron, sans-serif';
    ctx.fillStyle = '#ffcc4a';
    ctx.shadowColor = '#ff9a2a';
    ctx.shadowBlur = 18;
    ctx.fillText('TRIBUNAL ABERTO', cx, cy - 175);
    ctx.shadowBlur = 0;
    // Bloco de madeira e o martelo (erguido; desce a cada martelada)
    const by = cy - 10;
    ctx.fillStyle = '#4e2e14';
    ctx.beginPath(); ctx.ellipse(cx, by + 10, 46, 14, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#8a5428';
    ctx.beginPath(); ctx.ellipse(cx, by, 46, 14, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(cx - 46, by, 92, 10);
    ctx.fillStyle = '#b07038';
    ctx.beginPath(); ctx.ellipse(cx, by - 1, 38, 10, 0, 0, Math.PI * 2); ctx.fill();
    // Martelo: gira em volta da mão (à direita); a cabeça fica em cima do bloco quando bate
    const angle = c.knock > 6 ? 0 : c.knock > 0 ? 0.3 : 0.6;
    ctx.save();
    ctx.translate(cx + 130, by - 24);
    ctx.rotate(angle);
    ctx.fillStyle = '#8a5428';
    ctx.fillRect(-110, -5, 112, 10);              // cabo
    ctx.fillStyle = '#6a3c1a';
    ctx.fillRect(-160, -26, 56, 52);              // cabeça
    ctx.fillStyle = '#4e2e14';
    ctx.fillRect(-164, -28, 9, 56); ctx.fillRect(-109, -28, 9, 56);
    ctx.fillStyle = '#ffcc4a';
    ctx.fillRect(-135, -26, 6, 52);
    ctx.restore();
    // "TOC!" de cada martelada
    ctx.font = 'bold 30px Orbitron, sans-serif';
    for (let i = 0; i < (c.knocks || 0); i++) {
        ctx.fillStyle = '#ffffff';
        ctx.fillText('TOC!', cx - 190 + i * 190, by - 110 + (i === 1 ? -12 : 0));
    }
    // Sentença: papel com a acusação e o carimbo de culpado
    if (done) {
        const k = Math.min(1, (c.t - CANGERAS_COURT_GAVELS[2]) / 12);
        const py = cy + 110;
        ctx.globalAlpha = fade * k;
        ctx.fillStyle = '#f1e3c0';
        ctx.fillRect(cx - 300, py, 600, 150);
        ctx.strokeStyle = '#8a5a2a';
        ctx.lineWidth = 4;
        ctx.strokeRect(cx - 300, py, 600, 150);
        const name = (CHARACTERS.find(ch => ch.id === c.accused.characterType) || { name: '?' }).name.toUpperCase();
        ctx.fillStyle = '#2a1a0a';
        ctx.font = 'bold 26px Orbitron, sans-serif';
        ctx.fillText(`RÉU: ${name}`, cx, py + 40);
        ctx.font = 'bold 17px Orbitron, sans-serif';
        ctx.fillText(`CRIME: AGRESSÃO (${c.dealt} de dano causado)`, cx, py + 78);
        ctx.fillStyle = '#8a1010';
        ctx.fillText(`PENA: SEM ULTIMATE POR ${Math.round(CANGERAS_SENTENCE / 60)} SEGUNDOS`, cx, py + 112);
        // Carimbo
        const stamp = 1 + Math.max(0, 1 - k) * 1.5;
        ctx.save();
        ctx.translate(cx + 240, py - 4);
        ctx.rotate(-0.25);
        ctx.scale(stamp, stamp);
        ctx.strokeStyle = '#d01818';
        ctx.lineWidth = 4;
        ctx.strokeRect(-90, -22, 180, 44);
        ctx.fillStyle = '#d01818';
        ctx.font = 'bold 28px Orbitron, sans-serif';
        ctx.fillText('CULPADO', 0, 10);
        ctx.restore();
    }
    ctx.restore();
}

// Condenado pelo tribunal: balança riscada em cima da cabeça com os segundos que faltam
function drawSentenceMark(f) {
    const x = f.x, y = f.y - f.height - 34;
    ctx.save();
    ctx.fillStyle = 'rgba(120, 10, 10, 0.85)';
    ctx.beginPath(); ctx.arc(x, y, 11, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffcc4a';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.font = '13px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.fillText('⚖', x, y + 5);
    ctx.font = 'bold 10px Orbitron, sans-serif';
    ctx.fillStyle = '#ff8080';
    ctx.fillText(`${Math.ceil(f.sentenceTimer / 60)}s`, x + 22, y + 4);
    ctx.restore();
}

function drawBershowSlashes() {
    for (const slash of bershowSlashes) {
        const fade = slash.life / 18;
        const grow = Math.min(1, (18 - slash.life) / 4 + 0.25); // estica em poucos quadros
        const length = BERSHOW_SLASH_RANGE * grow;
        ctx.save();
        ctx.translate(slash.x, slash.y);
        ctx.rotate(Math.atan2(slash.dir.y, slash.dir.x));
        ctx.globalAlpha = fade;
        // Meia-lua comprida: borda vermelha, miolo branco
        for (const [width, color] of [[BERSHOW_SLASH_WIDTH * 0.9, 'rgba(255, 30, 40, 0.55)'], [BERSHOW_SLASH_WIDTH * 0.45, 'rgba(255, 120, 120, 0.8)'], [BERSHOW_SLASH_WIDTH * 0.15, '#ffffff']]) {
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.moveTo(0, -width / 2);
            ctx.quadraticCurveTo(length * 0.6, -width * 0.8, length, 0);
            ctx.quadraticCurveTo(length * 0.6, width * 0.8, 0, width / 2);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
    }
}

// Cesta holográfica da Enterrada do Coleone: aparece onde ele vai cair, com a área da batida marcada no chão
function drawDunkHoop(hoop) {
    const fade = hoop.slam ? Math.min(1, hoop.life / 15) : 1;
    const flicker = 0.75 + Math.sin(Date.now() / 40) * 0.15;
    const rimY = hoop.y - 150;
    ctx.save();
    ctx.globalAlpha = fade * flicker;
    if (!hoop.slam) {
        // Área da batida no chão
        ctx.setLineDash([8, 6]);
        ctx.strokeStyle = 'rgba(255, 122, 26, 0.7)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(hoop.x, hoop.y, COLEONE_SLAM_RADIUS, COLEONE_SLAM_RADIUS * 0.6, 0, 0, Math.PI * 2);
        ctx.stroke();
    }
    // Poste e tabela
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(63, 246, 255, 0.5)';
    ctx.beginPath();
    ctx.moveTo(hoop.x, hoop.y);
    ctx.lineTo(hoop.x, rimY - 12);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(63, 246, 255, 0.15)';
    ctx.strokeStyle = '#3ff6ff';
    ctx.lineWidth = 2;
    ctx.fillRect(hoop.x - 32, rimY - 48, 64, 40);
    ctx.strokeRect(hoop.x - 32, rimY - 48, 64, 40);
    ctx.strokeRect(hoop.x - 12, rimY - 30, 24, 18);
    // Rede (balança depois da enterrada) e aro
    const sway = hoop.slam ? Math.sin(hoop.life * 0.8) * 5 * (hoop.life / 30) : 0;
    ctx.strokeStyle = 'rgba(244, 246, 251, 0.8)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 6; i++) {
        const top = hoop.x - 18 + i * 6;
        ctx.beginPath();
        ctx.moveTo(top, rimY);
        ctx.lineTo(hoop.x - 10 + i * (20 / 6) + sway, rimY + 22);
        ctx.stroke();
    }
    ctx.strokeStyle = '#ff7a1a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(hoop.x, rimY, 18, 6, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
}

// Corrente do Anchor esticada até o inimigo enganchado
function drawAnchorChain(anchor, target) {
    ctx.save();
    const dx = target.x - anchor.x, dy = target.chestY - anchor.chestY;
    const links = Math.max(2, Math.floor(Math.hypot(dx, dy) / 10));
    for (let i = 0; i <= links; i++) {
        const t = i / links;
        ctx.fillStyle = i % 2 ? '#8a94a8' : '#c0c8d8';
        ctx.fillRect(anchor.x + dx * t - 2, anchor.chestY + dy * t - 2, 4, 4);
    }
    ctx.restore();
}

// Onda de choque do foguete do Titan: empurra, atordoa e fere os inimigos em volta da explosão
// (o alvo atingido em cheio já levou o dano do foguete e não leva o da onda)
function titanShockwave(x, y, titan, directHit) {
    shockwaves.push({ x, y, life: 20 });
    for (const enemy of fighters) {
        if (!alive(enemy) || enemy.team === titan.team || enemy === directHit || enemy.isInsideOpponent) continue;
        const d = Math.hypot(enemy.x - x, enemy.y - y);
        if (d > TITAN_SHOCKWAVE_RADIUS + enemy.radius) continue;
        const defended = enemy.takeDamage(TITAN_SHOCKWAVE_DAMAGE, {}, titan);
        if (defended) continue;
        enemy.push(d > 0 ? { x: (enemy.x - x) / d, y: (enemy.y - y) / d } : { x: 1, y: 0 }, 9);
        enemy.isParalyzed = true;
        enemy.paralysisTimer = Math.max(enemy.paralysisTimer, 18);
    }
}

function drawShockwaves() {
    for (const wave of shockwaves) {
        const progress = 1 - wave.life / 20;
        const radius = wave.radius || TITAN_SHOCKWAVE_RADIUS;
        ctx.save();
        ctx.strokeStyle = `rgba(255, 150, 40, ${1 - progress})`;
        ctx.lineWidth = 4 - progress * 3;
        ctx.beginPath();
        ctx.ellipse(wave.x, wave.y, radius * progress, radius * progress * 0.6, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
    }
}

// Explosão do Hades: depois do aviso, atinge todos os inimigos dentro do círculo
function updateHazards() {
    for (const hazard of hazards) {
        hazard.timer--;
        if (hazard.timer > 0) continue;
        for (const enemy of fighters) {
            if (!alive(enemy) || enemy.team === hazard.owner.team || enemy.isInsideOpponent) continue;
            if (Math.hypot(enemy.x - hazard.x, enemy.y - hazard.y) <= hazard.radius + enemy.radius) {
                enemy.takeDamage(HADES_DAMAGE, { type: 'burn' }, hazard.owner);
            }
        }
        sfx.play('explosion');
        createParticleEffect(null, 'ground_explosion', { x: hazard.x, y: hazard.y, count: 24 });
        // Anel de fogo correndo pelo chão até a borda da explosão (pixelfx)
        if (window.pixelFx) pixelFx.spawn('fire-ring', { x: hazard.x, y: hazard.y, reach: Math.round(hazard.radius / 2), seed: Math.floor(Math.random() * 1000) });
    }
    hazards = hazards.filter(h => h.timer > 0);
}

// Aviso no chão: círculo de fogo que vai enchendo até explodir
function drawHazards() {
    for (const hazard of hazards) {
        const progress = 1 - hazard.timer / HADES_WARNING_FRAMES;
        ctx.save();
        ctx.fillStyle = `rgba(255, 90, 0, ${0.12 + progress * 0.25})`;
        ctx.beginPath();
        ctx.arc(hazard.x, hazard.y, hazard.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 160, 40, 0.9)';
        ctx.lineWidth = 2;
        ctx.setLineDash([8, 6]);
        ctx.lineDashOffset = -Date.now() / 40;
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = 'rgba(255, 220, 80, 0.35)';
        ctx.beginPath();
        ctx.arc(hazard.x, hazard.y, hazard.radius * progress, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}
