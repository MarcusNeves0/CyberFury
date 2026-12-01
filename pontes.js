// --- Distrito Zero: as pontes entre as salas, uma de cada mundo ---
// A parte parada da ponte é desenhada uma vez numa imagem guardada na própria passarela (c.bridge); a cada passo
// só entra o que se mexe (luzes, gotas, brinquedos). Cada mundo registra a sua em BRIDGE_ART (a da Montanha fica
// no montanha.js). Mundo sem ponte própria usa a passarela de metal do distrito.js.
const BRIDGE_PAD = 44; // folga da imagem em volta da passarela (postes, cordas e sombra saem dela)
const BRIDGE_ART = {}; // mundo → { render(b), live(b, t) }

const bridgeDrawCorridorBase = drawCorridor;
drawCorridor = function (c, r) {
    const art = BRIDGE_ART[district.world];
    if (!art) return bridgeDrawCorridorBase(c, r);
    if (!c.bridge) c.bridge = makeBridge(c, r, art);
    ctx.drawImage(c.bridge.canvas, r.x - BRIDGE_PAD, r.y - BRIDGE_PAD);
    if (art.live) {
        ctx.save();
        art.live(c.bridge, district.steps);
        ctx.restore();
    }
};

function makeBridge(c, r, art) {
    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil(r.w) + BRIDGE_PAD * 2;
    canvas.height = Math.ceil(r.h) + BRIDGE_PAD * 2;
    const g = canvas.getContext('2d');
    g.translate(BRIDGE_PAD - r.x, BRIDGE_PAD - r.y);
    // nada passa das pontas (não suja o chão das salas); para os lados, sim. Na vertical, os postes da ponta de cima sobem
    g.beginPath();
    if (c.horizontal) g.rect(r.x, r.y - BRIDGE_PAD, r.w, r.h + BRIDGE_PAD * 2);
    else g.rect(r.x - BRIDGE_PAD, r.y - BRIDGE_PAD, r.w + BRIDGE_PAD * 2, r.h + BRIDGE_PAD);
    g.clip();
    const H = c.horizontal;
    const b = {
        canvas, g, r, H, L: H ? r.w : r.h, W: H ? r.h : r.w,
        rnd: seeded(Math.round(r.x * 7 + r.y * 13)),
        // u corre ao longo da ponte, v de um lado ao outro
        rect: (u, v, du, dv) => H ? g.fillRect(r.x + u, r.y + v, du, dv) : g.fillRect(r.x + v, r.y + u, dv, du),
        pt: (u, v) => H ? { x: r.x + u, y: r.y + v } : { x: r.x + v, y: r.y + u },
    };
    art.render(b);
    return b;
}

// Sombra lá embaixo, só para o lado (nunca para as pontas)
function bridgeShadow(b, alpha, off) {
    const { g, r } = b;
    g.fillStyle = `rgba(0, 0, 0, ${alpha})`;
    if (b.H) g.fillRect(r.x, r.y + off, r.w, r.h); else g.fillRect(r.x + off * 0.7, r.y, r.w, r.h);
}

// Caminho ao longo da ponte: v e altura (acima do piso) em função de u
function bridgePath(g, b, u0, u1, vAt, hAt) {
    g.beginPath();
    for (let u = u0; ; u += 6) {
        const uu = Math.min(u, u1);
        const p = b.pt(uu, vAt(uu));
        const y = p.y - (hAt ? hAt(uu) : 0);
        if (uu === u0) g.moveTo(p.x, y); else g.lineTo(p.x, y);
        if (uu >= u1) break;
    }
}

function bridgeLine(g, a, z) {
    g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(z.x, z.y); g.stroke();
}

// =====================================================================
// Neon City: ponte de vidro escuro em placas, bordas de neon, corrimão holográfico e setas de luz correndo
// =====================================================================
const NEON_PANEL = 46, NEON_RAIL_H = 16, NEON_PYLON_H = 34;
BRIDGE_ART.neon = { render: renderNeonBridge, live: liveNeonBridge };

function renderNeonBridge(b) {
    const { g, rect, pt, L, W, r, H } = b;
    bridgeShadow(b, 0.45, 18);
    // a luz da ponte bate no vazio em volta
    g.fillStyle = 'rgba(63, 246, 255, 0.07)';
    rect(0, -12, L, W + 24);
    // bordas de metal
    g.fillStyle = '#241a40';
    rect(0, 0, L, 10);
    rect(0, W - 10, L, 10);
    if (H) { g.fillStyle = '#120c24'; rect(0, W, L, 5); } // espessura da ponte
    // placas de vidro
    g.fillStyle = '#07050f';
    rect(0, 10, L, W - 20);
    for (let u = 0; u < L; u += NEON_PANEL) {
        const pw = Math.min(NEON_PANEL - 3, L - u);
        g.fillStyle = '#150f2c';
        rect(u, 10, pw, W - 20);
        g.fillStyle = 'rgba(130, 110, 230, 0.07)'; // reflexo
        rect(u, 10, pw, (W - 20) * 0.4);
        g.fillStyle = 'rgba(140, 120, 230, 0.22)';
        rect(u + 4, 14, pw - 8, 1);
        rect(u + 4, W - 15, pw - 8, 1);
        rect(u + 4, 14, 1, W - 28);
        rect(u + pw - 5, 14, 1, W - 28);
        g.fillStyle = '#4a3a7a';
        for (const [du, dv] of [[2, 12], [pw - 4, 12], [2, W - 14], [pw - 4, W - 14]]) rect(u + du, dv, 2, 2);
    }
    // neon nas bordas
    for (const v of [7, W - 7]) {
        g.fillStyle = 'rgba(63, 246, 255, 0.25)';
        rect(0, v - 3, L, 6);
        g.fillStyle = '#3ff6ff';
        rect(0, v - 1, L, 2);
    }
    // faixa de portão nas pontas (amarela e preta)
    for (const u0 of [0, L - 10]) {
        for (let v = 0, k = 0; v < W; v += 12, k++) {
            g.fillStyle = k % 2 ? '#1a1430' : '#ffd23f';
            rect(u0, v, 10, Math.min(12, W - v));
        }
    }
    // corrimão holográfico: postes finos, um campo de luz translúcido e a barra magenta em cima
    const n = Math.max(2, Math.round(L / 70));
    for (const v of [3, W - 3]) {
        if (H) {
            g.fillStyle = 'rgba(63, 246, 255, 0.07)';
            g.fillRect(r.x, r.y + v - NEON_RAIL_H, r.w, NEON_RAIL_H);
            g.fillStyle = 'rgba(63, 246, 255, 0.1)';
            for (let k = 3; k < NEON_RAIL_H; k += 4) g.fillRect(r.x, r.y + v - k, r.w, 1);
        }
        for (let i = 0; i <= n; i++) {
            const p = pt(8 + i * (L - 16) / n, v);
            g.fillStyle = '#2e2450';
            g.fillRect(p.x - 2, p.y - NEON_RAIL_H, 4, NEON_RAIL_H);
            g.fillStyle = '#6a5aa0';
            g.fillRect(p.x - 2, p.y - NEON_RAIL_H, 1, NEON_RAIL_H);
        }
        const a = pt(0, v), z = pt(L, v);
        a.y -= NEON_RAIL_H; z.y -= NEON_RAIL_H;
        g.strokeStyle = 'rgba(255, 77, 255, 0.3)';
        g.lineWidth = 6;
        bridgeLine(g, a, z);
        g.strokeStyle = '#ff4dff';
        g.lineWidth = 2;
        bridgeLine(g, a, z);
    }
    // pilares com emissor nas quatro pontas
    b.caps = [];
    for (const u of [8, L - 8]) for (const v of [3, W - 3]) {
        const p = pt(u, v);
        g.fillStyle = 'rgba(0, 0, 0, 0.4)';
        g.beginPath(); g.ellipse(p.x + 2, p.y + 2, 8, 3, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#1e1838';
        g.fillRect(p.x - 5, p.y - NEON_PYLON_H, 10, NEON_PYLON_H + 2);
        g.fillStyle = '#3a2e66';
        g.fillRect(p.x - 5, p.y - NEON_PYLON_H, 3, NEON_PYLON_H + 2);
        g.fillStyle = '#3ff6ff';
        g.fillRect(p.x - 5, p.y - 14, 10, 2);
        g.fillStyle = '#ff4dff';
        g.fillRect(p.x - 5, p.y - 22, 10, 1);
        g.fillStyle = '#0a0718';
        g.fillRect(p.x - 4, p.y - NEON_PYLON_H - 4, 8, 5);
        b.caps.push({ x: p.x, y: p.y - NEON_PYLON_H - 2 });
    }
}

function liveNeonBridge(b, t) {
    const { pt, L, W } = b;
    // setas no meio, com uma onda de luz correndo no sentido da ponte
    ctx.lineWidth = 3;
    const mid = W / 2;
    for (let u = 28; u < L - 24; u += 34) {
        const a = 0.12 + 0.7 * Math.pow(Math.max(0, Math.sin(u * 0.06 - t * 0.12)), 3);
        ctx.strokeStyle = `rgba(255, 77, 255, ${a})`;
        const p1 = pt(u - 7, mid - 13), p2 = pt(u + 5, mid), p3 = pt(u - 7, mid + 13);
        ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p3.x, p3.y); ctx.stroke();
    }
    // um pulso corre por cada corrimão
    for (const [k, v] of [[0, 3], [1, W - 3]]) {
        const u = ((t * 4 + k * L / 2) % (L + 80)) - 40;
        if (u < 0 || u > L) continue;
        const p = pt(u, v);
        const y = p.y - NEON_RAIL_H;
        const glow = ctx.createRadialGradient(p.x, y, 1, p.x, y, 18);
        glow.addColorStop(0, 'rgba(255, 160, 255, 0.7)');
        glow.addColorStop(1, 'rgba(255, 77, 255, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(p.x - 18, y - 18, 36, 36);
        ctx.fillStyle = '#fff';
        ctx.fillRect(p.x - 2, y - 1, 4, 2);
    }
    // emissores dos pilares
    for (const c of b.caps) {
        const on = 0.6 + 0.4 * Math.sin(t * 0.1 + c.x * 0.05);
        const glow = ctx.createRadialGradient(c.x, c.y, 1, c.x, c.y, 24);
        glow.addColorStop(0, `rgba(63, 246, 255, ${0.5 * on})`);
        glow.addColorStop(1, 'rgba(63, 246, 255, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(c.x - 24, c.y - 24, 48, 48);
        ctx.fillStyle = `rgba(200, 255, 255, ${on})`;
        ctx.fillRect(c.x - 3, c.y - 1, 6, 3);
    }
}

// =====================================================================
// Mundo das Teias: ponte feita de teia, fios grossos ao longo, fios cruzando, cordas de seda dos lados,
// gotas de orvalho brilhando, casulos pendurados e uma aranhinha andando na beira
// =====================================================================
const WEB_STRANDS = 9, WEB_ROPE_H = 14, WEB_SPAN = 90;
BRIDGE_ART.web = { render: renderWebBridge, live: liveWebBridge };

function renderWebBridge(b) {
    const { g, rect, pt, L, W, rnd, H } = b;
    bridgeShadow(b, 0.3, 16);
    // um lençol fino de seda (dá para ver o escuro através) com partes mais grossas
    g.fillStyle = 'rgba(170, 160, 215, 0.10)';
    rect(0, 6, L, W - 12);
    for (let i = 0; i < L / 25; i++) {
        const p = pt(rnd() * L, 16 + rnd() * (W - 32));
        g.fillStyle = 'rgba(225, 218, 245, 0.07)';
        g.beginPath(); g.ellipse(p.x, p.y, 18 + rnd() * 26, 10 + rnd() * 12, rnd() * 3, 0, Math.PI * 2); g.fill();
    }
    // fios ao longo (os que seguram o peso), balançando um pouco
    const strands = [];
    for (let i = 0; i < WEB_STRANDS; i++) {
        const v0 = 8 + (W - 16) * i / (WEB_STRANDS - 1), ph = rnd() * 6, f = 0.015 + rnd() * 0.03;
        const amp = i === 0 || i === WEB_STRANDS - 1 ? 0 : 3 + rnd() * 4;
        strands.push(u => v0 + Math.sin(u * f + ph) * amp);
    }
    // fios cruzando, tortos: uns de lado a lado, outros só entre alguns fios
    g.lineWidth = 1.1;
    for (let u = 4; u < L - 2; u += 14 + rnd() * 16) {
        const s0 = rnd() < 0.6 ? 0 : Math.floor(rnd() * 4), s1 = rnd() < 0.6 ? WEB_STRANDS - 1 : 5 + Math.floor(rnd() * 3);
        const lean = (rnd() - 0.5) * 22;
        const a = pt(u, strands[s0](u)), z = pt(u + lean, strands[s1](u + lean));
        const m = pt(u + lean / 2 + (rnd() - 0.5) * 20, (strands[s0](u) + strands[s1](u)) / 2);
        g.strokeStyle = `rgba(200, 194, 232, ${0.2 + rnd() * 0.2})`;
        g.beginPath(); g.moveTo(a.x, a.y); g.quadraticCurveTo(m.x, m.y, z.x, z.y); g.stroke();
    }
    // teias redondas tecidas no meio da ponte
    for (let i = 0; i < Math.max(1, Math.round(L / 160)); i++) {
        const c = pt(30 + rnd() * (L - 60), W * (0.3 + rnd() * 0.4)), size = 22 + rnd() * 14, a0 = rnd() * 6;
        g.strokeStyle = 'rgba(225, 218, 250, 0.35)';
        g.lineWidth = 1;
        for (let k = 0; k < 10; k++) { const a = a0 + k / 10 * Math.PI * 2; bridgeLine(g, c, { x: c.x + Math.cos(a) * size, y: c.y + Math.sin(a) * size * 0.6 }); }
        g.beginPath();
        for (let s = 0; s < 1; s += 0.01) {
            const a = a0 + s * Math.PI * 2 * 5, rr = size * (0.15 + 0.85 * s);
            const x = c.x + Math.cos(a) * rr, y = c.y + Math.sin(a) * rr * 0.6;
            if (s === 0) g.moveTo(x, y); else g.lineTo(x, y);
        }
        g.stroke();
    }
    // e alguns em diagonal, ligando um fio ao outro
    g.strokeStyle = 'rgba(200, 194, 232, 0.22)';
    for (let i = 0; i < L / 22; i++) {
        const u = rnd() * L, du = 18 + rnd() * 36, s0 = Math.floor(rnd() * (WEB_STRANDS - 2)), s1 = s0 + 1 + Math.floor(rnd() * 2);
        bridgeLine(g, pt(u, strands[s0](u)), pt(u + du, strands[Math.min(s1, WEB_STRANDS - 1)](u + du)));
    }
    for (let i = 0; i < WEB_STRANDS; i++) {
        const edge = i === 0 || i === WEB_STRANDS - 1;
        g.strokeStyle = edge ? 'rgba(232, 226, 252, 0.7)' : 'rgba(215, 208, 242, 0.5)';
        g.lineWidth = edge ? 3 : 1.6;
        bridgePath(g, b, 0, L, strands[i]);
        g.stroke();
    }
    // nas pontas, a teia gruda no chão da sala: leques de fios
    g.strokeStyle = 'rgba(220, 214, 245, 0.3)';
    g.lineWidth = 1;
    for (const [u0, dir] of [[0, 1], [L, -1]]) for (const v0 of [0, W]) {
        for (let k = 1; k <= 5; k++) bridgeLine(g, pt(u0, v0), pt(u0 + dir * (14 + k * 6), v0 + (v0 ? -1 : 1) * k * W / 9));
    }
    g.fillStyle = 'rgba(232, 226, 252, 0.22)';
    rect(0, 0, 6, W);
    rect(L - 6, 0, 6, W);
    // cordas de seda dos lados, presas em nós de teia, com fios descendo até a ponte
    const n = Math.max(1, Math.round(L / WEB_SPAN));
    const knots = [];
    for (let i = 0; i <= n; i++) knots.push(4 + i * (L - 8) / n);
    for (const v of [3, W - 3]) {
        const hAt = u => {
            const i = Math.min(n - 1, Math.floor((u - 4) / ((L - 8) / n)));
            const s = (u - knots[i]) / (knots[i + 1] - knots[i]);
            return WEB_ROPE_H - 7 * 4 * s * (1 - s);
        };
        g.strokeStyle = 'rgba(210, 204, 238, 0.45)';
        g.lineWidth = 1;
        for (let u = 8; u < L - 6; u += 9 + rnd() * 5) {
            const p = pt(u, v), h = hAt(u);
            bridgeLine(g, p, { x: p.x + (rnd() - 0.5) * 4, y: p.y - h });
        }
        g.strokeStyle = 'rgba(240, 236, 255, 0.85)';
        g.lineWidth = 2.2;
        bridgePath(g, b, 4, L - 4, () => v, hAt);
        g.stroke();
        g.strokeStyle = 'rgba(160, 150, 200, 0.5)';
        g.lineWidth = 1;
        bridgePath(g, b, 4, L - 4, u => v + Math.sin(u * 0.4) * 1.5, u => hAt(u) - 1);
        g.stroke();
        for (const u of knots) {
            const p = pt(u, v);
            g.fillStyle = '#e8e4f4';
            g.beginPath(); g.ellipse(p.x, p.y - WEB_ROPE_H, 5, 4, 0, 0, Math.PI * 2); g.fill();
            g.fillStyle = 'rgba(140, 130, 180, 0.6)';
            g.fillRect(p.x - 4, p.y - WEB_ROPE_H, 8, 1);
            g.strokeStyle = 'rgba(232, 226, 252, 0.6)';
            g.lineWidth = 1.5;
            bridgeLine(g, p, { x: p.x, y: p.y - WEB_ROPE_H });
        }
    }
    // casulos pendurados do lado de fora
    for (let i = 0; i < Math.max(1, Math.floor(L / 200)); i++) {
        const u = 40 + rnd() * (L - 80), p = pt(u, W);
        const cx = H ? p.x : p.x + 12, cy = H ? p.y + 20 : p.y + 10;
        g.strokeStyle = 'rgba(220, 214, 245, 0.6)';
        g.lineWidth = 1;
        bridgeLine(g, p, { x: cx, y: cy - 10 });
        g.fillStyle = '#c8c4d8';
        g.beginPath(); g.ellipse(cx, cy, 6, 10, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#e8e4f4';
        g.beginPath(); g.ellipse(cx - 2, cy - 3, 2, 5, 0, 0, Math.PI * 2); g.fill();
        g.strokeStyle = 'rgba(120, 110, 150, 0.6)';
        for (let k = -6; k <= 6; k += 4) { g.beginPath(); g.moveTo(cx - 6, cy + k); g.lineTo(cx + 6, cy + k + 2); g.stroke(); }
    }
    // gotas de orvalho nos fios (brilham em live)
    b.drops = [];
    for (let i = 0; i < L / 14; i++) {
        const u = rnd() * L, p = pt(u, strands[Math.floor(rnd() * WEB_STRANDS)](u));
        b.drops.push({ x: p.x, y: p.y, ph: rnd() * 6 });
    }
    b.spider = L > 140 ? { ph: rnd() * 6, side: rnd() < 0.5 ? 10 : W - 10 } : null;
}

function liveWebBridge(b, t) {
    for (const d of b.drops) {
        const k = Math.pow(Math.max(0, Math.sin(t * 0.04 + d.ph)), 6);
        if (k > 0.3) {
            ctx.fillStyle = `rgba(190, 160, 255, ${0.3 * k})`;
            ctx.fillRect(d.x - 4, d.y - 4, 8, 8);
        }
        ctx.fillStyle = `rgba(230, 244, 255, ${0.35 + 0.65 * k})`;
        ctx.fillRect(d.x - 1, d.y - 1, 2, 2);
    }
    // aranhinha andando na beira da ponte, vai e volta
    const s = b.spider;
    if (!s) return;
    const u = b.L / 2 + Math.sin(t * 0.006 + s.ph) * b.L * 0.38;
    const going = Math.cos(t * 0.006 + s.ph) >= 0 ? 1 : -1;
    const p = b.pt(u, s.side);
    const leg = Math.sin(t * 0.5) * 1.5;
    ctx.strokeStyle = '#2a2236';
    ctx.lineWidth = 1;
    for (let k = -1.5; k <= 1.5; k += 1) {
        ctx.beginPath();
        ctx.moveTo(p.x - 6, p.y + k * 2.5 + leg * (k > 0 ? 1 : -1)); ctx.lineTo(p.x, p.y);
        ctx.lineTo(p.x + 6, p.y + k * 2.5 - leg * (k > 0 ? 1 : -1));
        ctx.stroke();
    }
    ctx.fillStyle = '#1a1424';
    ctx.beginPath(); ctx.ellipse(p.x, p.y - 1, 4, 3, 0, 0, Math.PI * 2); ctx.fill();
    const hp = b.pt(u + going * 4, s.side);
    ctx.beginPath(); ctx.arc(hp.x, hp.y - 1, 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ff3b3b';
    ctx.fillRect(hp.x - 1, hp.y - 2, 1, 1);
    ctx.fillRect(hp.x + 1, hp.y - 2, 1, 1);
}

// =====================================================================
// Casa do Gato: ponte de arranhador, uma tábua enrolada em sisal com carpete roxo nas bordas, marcas de unha,
// pegadas, um novelo de lã largado e postes de arranhador nas pontas com bolinhas penduradas balançando
// =====================================================================
const CAT_CARPET = 15, CAT_POST_H = 30;
BRIDGE_ART.cathouse = { render: renderCatBridge, live: liveCatBridge };

function renderCatBridge(b) {
    const { g, rect, pt, L, W, rnd, H } = b;
    bridgeShadow(b, 0.45, 20);
    if (H) { g.fillStyle = '#3e2840'; rect(0, W, L, 7); } // espessura da ponte
    // carpete roxo nas bordas, felpudo
    for (const v0 of [0, W - CAT_CARPET]) {
        g.fillStyle = '#7a5a8a';
        rect(0, v0, L, CAT_CARPET);
        g.fillStyle = '#9a7aaa';
        rect(0, v0, L, 3);
        g.fillStyle = '#5a3e6a';
        rect(0, v0 + CAT_CARPET - 2, L, 2);
        for (let i = 0; i < L / 2.5; i++) {
            g.fillStyle = rnd() < 0.5 ? 'rgba(255, 255, 255, 0.10)' : 'rgba(0, 0, 0, 0.15)';
            rect(rnd() * L, v0 + 3 + rnd() * (CAT_CARPET - 6), 2, 2);
        }
    }
    // sisal: voltas de corda atravessando a ponte
    const inner = W - CAT_CARPET * 2;
    for (let u = 0, k = 0; u < L; u += 5, k++) {
        const du = Math.min(5, L - u);
        g.fillStyle = k % 2 ? '#c8a870' : '#ba9a62';
        rect(u, CAT_CARPET, du, inner);
        g.fillStyle = 'rgba(80, 55, 25, 0.35)';
        rect(u + du - 1, CAT_CARPET, 1, inner);
        g.fillStyle = 'rgba(255, 240, 200, 0.18)';
        for (let v = CAT_CARPET + 2 + (k % 2) * 3; v < W - CAT_CARPET - 2; v += 6) rect(u + 1, v, 2, 2);
    }
    // marcas de unha: a corda desfiada
    for (let i = 0; i < L / 55; i++) {
        const u = 14 + rnd() * (L - 40), v = CAT_CARPET + 8 + rnd() * (inner - 30);
        for (let k = 0; k < 3; k++) {
            g.fillStyle = 'rgba(90, 60, 30, 0.55)';
            rect(u + k * 5, v + k, 2, 16);
            g.fillStyle = 'rgba(255, 238, 200, 0.55)';
            rect(u + k * 5 + 2, v + k, 1, 16);
        }
    }
    // pegadas atravessando
    g.fillStyle = 'rgba(90, 60, 30, 0.4)';
    for (let i = 0; i < L / 40; i++) {
        const u = 20 + rnd() * (L - 40), v = CAT_CARPET + 12 + rnd() * (inner - 24);
        const p = pt(u, v);
        g.beginPath(); g.arc(p.x, p.y, 3.5, 0, Math.PI * 2); g.fill();
        for (let k = -1; k <= 1; k++) {
            const tp = pt(u + 5, v + k * 3.5);
            g.beginPath(); g.arc(tp.x, tp.y, 1.6, 0, Math.PI * 2); g.fill();
        }
    }
    // tampa de madeira nas pontas
    for (const u0 of [0, L - 8]) {
        g.fillStyle = '#6a4a30';
        rect(u0, 0, 8, W);
        g.fillStyle = '#8a6440';
        rect(u0, 0, 2, W);
    }
    // novelo de lã largado no carpete, com o fio solto pela ponte
    if (L > 140) {
        const u = 40 + rnd() * (L - 110), v = W - CAT_CARPET / 2;
        g.strokeStyle = '#d0384a';
        g.lineWidth = 1.5;
        bridgePath(g, b, u, Math.min(L - 12, u + 90), uu => v - 8 - (uu - u) * 0.25 - Math.sin((uu - u) * 0.09) * 7);
        g.stroke();
        const p = pt(u, v);
        g.fillStyle = 'rgba(0, 0, 0, 0.3)';
        g.beginPath(); g.ellipse(p.x + 1, p.y + 5, 8, 3, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#d0384a';
        g.beginPath(); g.arc(p.x, p.y, 7, 0, Math.PI * 2); g.fill();
        g.strokeStyle = '#ff6b7a';
        g.lineWidth = 1;
        for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(p.x, p.y, 6 - k * 2, k, k + 2.2); g.stroke(); }
    }
    // postes de arranhador nas pontas, com uma bolinha pendurada (balança em live)
    b.toys = [];
    for (const u of [10, L - 10]) for (const v of [5, W - 5]) {
        const p = pt(u, v);
        g.fillStyle = 'rgba(0, 0, 0, 0.35)';
        g.beginPath(); g.ellipse(p.x + 2, p.y + 2, 11, 4, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#6a4a30';
        g.fillRect(p.x - 10, p.y - 4, 20, 7);
        g.fillStyle = '#c8a870';
        g.fillRect(p.x - 5, p.y - CAT_POST_H, 10, CAT_POST_H - 3);
        g.strokeStyle = '#9a7a48';
        g.lineWidth = 1;
        for (let y = p.y - CAT_POST_H + 2; y < p.y - 4; y += 4) { g.beginPath(); g.moveTo(p.x - 5, y); g.lineTo(p.x + 5, y + 2); g.stroke(); }
        g.fillStyle = '#7a5a8a';
        g.fillRect(p.x - 11, p.y - CAT_POST_H - 7, 22, 8);
        g.fillStyle = '#9a7aaa';
        g.fillRect(p.x - 11, p.y - CAT_POST_H - 7, 22, 2);
        b.toys.push({ x: p.x + 8, y: p.y - CAT_POST_H, ph: rnd() * 6 });
    }
}

function liveCatBridge(b, t) {
    for (const toy of b.toys) {
        const a = Math.sin(t * 0.06 + toy.ph) * 0.45;
        const bx = toy.x + Math.sin(a) * 14, by = toy.y + Math.cos(a) * 14;
        ctx.strokeStyle = '#ddd';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(toy.x, toy.y); ctx.lineTo(bx, by); ctx.stroke();
        ctx.fillStyle = '#ff4d8a';
        ctx.beginPath(); ctx.arc(bx, by + 3, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffa0c4';
        ctx.fillRect(bx - 2, by + 1, 2, 2);
    }
}
