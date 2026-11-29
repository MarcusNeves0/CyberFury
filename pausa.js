// Menu do ESC (ou Start no controle)
// No meio da luta, pausa e abre uma lista: Continuar, Opções, Som e Sair para o menu principal.
// Nos menus, abre a mesma lista (sem pausar nada) para mexer nas opções e no som.

const PAD_START = 9; // botão Start / Options do controle

const pauseOpen = () => !pauseScreen.classList.contains('hidden');

function openPause() {
    if (!loadingScreen.classList.contains('hidden')) return; // tela de carregamento: a luta já vai começar
    const inFight = gameState === 'FIGHT';
    gamePaused = inFight;
    document.getElementById('pause-title').innerText = inFight ? 'PAUSA' : 'MENU';
    document.getElementById('pause-resume-label').innerText = inFight ? 'Continuar' : 'Fechar';
    // Já na tela inicial, não tem para onde sair
    const home = !hubScreen.classList.contains('hidden') && hubPage === 'home';
    document.querySelector('.pause-quit').classList.toggle('hidden', home);
    showPausePage('main');
    pauseScreen.classList.remove('hidden');
}

function closePause() {
    pauseScreen.classList.add('hidden');
    gamePaused = false;
    if (padFocus && pauseScreen.contains(padFocus)) setPadFocus(null);
}

function showPausePage(page) {
    for (const name of ['main', 'options', 'sound']) {
        document.getElementById(`pause-${name}`).classList.toggle('hidden', name !== page);
    }
    if (page === 'options') refreshOptions();
    if (padFocus && pauseScreen.contains(padFocus)) setPadFocus(null); // o controle seleciona o primeiro item da página nova
}

// ESC / ◯: numa subpágina, volta para a lista; na lista, fecha
function pauseBack() {
    if (document.getElementById('pause-main').classList.contains('hidden')) showPausePage('main');
    else closePause();
}

function pauseAction(action) {
    if (action === 'resume') closePause();
    else if (action === 'options') showPausePage('options');
    else if (action === 'sound') showPausePage('sound');
    else if (action === 'back') showPausePage('main');
    else if (action === 'quit') { closePause(); goToMenu(); }
}

// --- Opções (lembradas entre uma partida e outra) ---
const pauseOptions = { panel: true, shake: true };
try {
    pauseOptions.panel = localStorage.getItem('cyberfury-panel') !== 'off';
    pauseOptions.shake = localStorage.getItem('cyberfury-shake') !== 'off';
} catch (e) { /* sem localStorage: fica o padrão */ }

function applyOptions() {
    document.body.classList.toggle('no-controls-panel', !pauseOptions.panel);
    shakeEnabled = pauseOptions.shake;
    try {
        localStorage.setItem('cyberfury-panel', pauseOptions.panel ? 'on' : 'off');
        localStorage.setItem('cyberfury-shake', pauseOptions.shake ? 'on' : 'off');
    } catch (e) { }
}

function refreshOptions() {
    const state = {
        panel: pauseOptions.panel,
        shake: pauseOptions.shake,
        fullscreen: !!document.fullscreenElement,
    };
    for (const button of document.querySelectorAll('#pause-options .pause-toggle')) {
        const on = state[button.dataset.option];
        button.querySelector('b').innerText = on ? 'LIGADO' : 'DESLIGADO';
        button.classList.toggle('off', !on);
    }
}

function toggleOption(option) {
    if (option === 'fullscreen') {
        const request = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
        if (request && request.catch) request.catch(() => { });
        return; // o rótulo muda quando o navegador avisa (fullscreenchange)
    }
    pauseOptions[option] = !pauseOptions[option];
    applyOptions();
    refreshOptions();
}

function setupPauseMenu() {
    applyOptions();
    for (const button of pauseScreen.querySelectorAll('[data-pause]')) {
        button.addEventListener('click', () => { pauseAction(button.dataset.pause); button.blur(); });
    }
    for (const button of pauseScreen.querySelectorAll('[data-option]')) {
        button.addEventListener('click', () => { toggleOption(button.dataset.option); button.blur(); });
    }
    // Clicar fora do quadro fecha (como o ESC)
    pauseScreen.addEventListener('click', e => { if (e.target === pauseScreen) closePause(); });
    document.addEventListener('fullscreenchange', refreshOptions);

    window.addEventListener('keydown', e => {
        if (e.key !== 'Escape') return;
        e.preventDefault();
        if (pauseOpen()) pauseBack();
        else openPause();
    });

    // Start no controle abre e fecha (nos menus e na luta)
    const startWasDown = {};
    setInterval(() => {
        for (const gp of getGamepads()) {
            const down = !!(gp.buttons[PAD_START] && gp.buttons[PAD_START].pressed);
            if (down && !startWasDown[gp.index]) {
                if (pauseOpen()) closePause();
                else openPause();
            }
            startWasDown[gp.index] = down;
        }
    }, 30);

    // A tela do jogo muda de tamanho sem a janela mudar (painel de controles ligado/desligado, tela cheia):
    // o canvas acompanha
    window.addEventListener('load', () => {
        if (window.ResizeObserver) new ResizeObserver(() => resizeCanvas()).observe(gameContainer);
    });
}

setupPauseMenu();
