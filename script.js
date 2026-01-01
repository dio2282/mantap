// DOM Elements
const simBtns = document.querySelectorAll('.sim-btn');
const logOutput = document.getElementById('log-output');
const backend = document.getElementById('backend');
const master = document.getElementById('master');
const packet1 = document.getElementById('packet-1');
const packet2 = document.getElementById('packet-2');

// Status
const logs = [];

function log(message, type = 'info') {
    const time = new Date().toLocaleTimeString('id-ID', { hour12: false });
    const div = document.createElement('div');
    div.className = `log-line ${type}`;
    div.innerHTML = `<span class="log-time">[${time}]</span> ${message}`;
    logOutput.appendChild(div);
    logOutput.scrollTop = logOutput.scrollHeight;
}

function clearLogs() {
    logOutput.innerHTML = '';
}

function resetAnimations() {
    packet1.style.animation = 'none';
    packet2.style.animation = 'none';
    backend.classList.remove('error');
    master.classList.remove('error');
    packet1.style.opacity = 0;
    packet2.style.opacity = 0;
}

function runSimulation(scenario) {
    clearLogs();
    resetAnimations();

    // Reset state
    master.querySelector('.status-indicator').style.backgroundColor = '#10b981';

    if (scenario === 'buy') {
        runBuyScenario();
    } else if (scenario === 'offline') {
        runOfflineScenario();
    } else if (scenario === 'race') {
        runRaceScenario();
    }
}

// Scenario 1: Normal Buy (Hybrid/DioGems Flow)
function runBuyScenario() {
    log('System: Starting Transaction Simulation...');

    setTimeout(() => {
        log('Backend: Player clicked "Buy Key"');
        log('Backend: Sending request to Master via Velocity...');

        // Packet 1: Backend -> Checkpoint
        packet1.style.animation = 'packetMoveRight 1s linear forwards';
        packet1.style.opacity = 1;
    }, 500);

    setTimeout(() => {
        // Packet 2: Checkpoint -> Master
        packet2.style.animation = 'packetMoveRight 1s linear forwards';
        packet2.style.opacity = 1;
        log('Proxy: Forwarding packet to Master...');
    }, 1500);

    setTimeout(() => {
        log('Master: Request received. Validating balance...', 'success');
        log('Master: Balance sufficient. Deducting 50,000 gems.');
    }, 2500);

    setTimeout(() => {
        // Return trip
        resetAnimations();
        packet2.style.animation = 'packetMoveLeft 1s linear forwards';
        packet2.style.opacity = 1;
        log('Master: Sending success confirmation...');
    }, 3500);

    setTimeout(() => {
        packet1.style.animation = 'packetMoveLeft 1s linear forwards';
        packet1.style.opacity = 1;
        log('Proxy: Forwarding to Backend...');
    }, 4500);

    setTimeout(() => {
        log('Backend: Success received! Giving item to player.', 'success');
    }, 5500);
}

// Scenario 2: Master Down (DioGems Fail)
function runOfflineScenario() {
    log('System: Simulating Master Server CRASH/RESTART in DioGems architecture...');

    // Set Master to Down
    master.querySelector('.status-indicator').style.backgroundColor = '#ef4444';

    setTimeout(() => {
        log('Backend: Sending request (Player expects item)...');
        packet1.style.animation = 'packetMoveRight 1s linear forwards';
        packet1.style.opacity = 1;
    }, 500);

    setTimeout(() => {
        log('Proxy: Forwarding packet to Master...');
        packet2.style.animation = 'packetMoveRight 1s linear forwards';
        packet2.style.opacity = 1;
    }, 1500);

    setTimeout(() => {
        log('Master: [OFFLINE] Packet DROPPED!', 'error');
        master.classList.add('error');
        packet2.style.opacity = 0; // Disappear
    }, 2500);

    setTimeout(() => {
        log('Backend: Waiting for response...', 'warning');
    }, 3500);

    setTimeout(() => {
        log('Backend: ... Still waiting ...', 'warning');
    }, 5500);

    setTimeout(() => {
        log('CRITICAL: Transaction lost. No error displayed to player.', 'error');
        log('FIX: Kacoins (API) would throw "ConnectionRefused" immediately.', 'success');
    }, 7000);
}

// Scenario 3: Race Condition
function runRaceScenario() {
    log('System: Simulating Double Spend Attack...');
    log('Info: Player has 50,000 gems. Clicks "Buy" twice instantly.');

    setTimeout(() => {
        log('Request #1: Sent');
        packet1.style.animation = 'packetMoveRight 1.5s linear infinite'; // Spam visual
        packet1.style.opacity = 1;
    }, 500);

    setTimeout(() => {
        log('Request #2: Sent (Before #1 processed)');
        packet2.style.animation = 'packetMoveRight 1.6s linear infinite';
        packet2.style.opacity = 1;
    }, 700);

    setTimeout(() => {
        log('DioGems (Async): Both packets arrive same tick.');
        log('Master: Process #1 -> 50,000 OK. Balance 0.');
        log('Master: Process #2 -> Is 0 >= 50,000? NO.', 'error');
    }, 2500);

    setTimeout(() => {
        log('Kacoins (Atomic): API locks row during update.', 'success');
        log('Result: Safe in both if DB is ACID complaint.');
    }, 4000);
}


// Event Listeners
simBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        simBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        runSimulation(e.target.dataset.scenario);
    });
});

// Init
log('Ready. Select a simulation to begin.');
