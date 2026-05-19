// UI Manager - Screen Rendering and Event Handling

let currentScreen = 'start';
let selectedAthlete = 1;
let selectedDistance = null;

function renderScreen(screenName) {
    currentScreen = screenName;
    const app = document.getElementById('app');
    const template = document.getElementById(`screen-${screenName}`);
    if (!template) return;

    const clone = template.content.cloneNode(true);
    app.innerHTML = '';
    app.appendChild(clone);

    // Attach event listeners based on screen
    setTimeout(() => attachEventListeners(screenName), 0);
}

function attachEventListeners(screenName) {
    // Screen navigation
    document.querySelectorAll('[data-screen]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            renderScreen(e.target.dataset.screen);
        });
    });

    if (screenName === 'start') {
        renderStartScreen();
    } else if (screenName === 'play') {
        renderPlayScreen();
    } else if (screenName === 'recruit') {
        renderRecruitScreen();
    } else if (screenName === 'sponsor') {
        renderSponsorScreen();
    } else if (screenName === 'shop') {
        renderShopScreen();
    }
}

// START SCREEN
function renderStartScreen() {
    document.querySelector('.currency-amount').textContent = gameManager.state.currency;
}

// PLAY SCREEN
function renderPlayScreen() {
    const athleteList = document.getElementById('athlete-list');
    const startBtn = document.getElementById('start-race');

    // Render athlete selection
    gameManager.getTeam().forEach(athlete => {
        const div = document.createElement('div');
        div.className = 'athlete-item' + (athlete.id === selectedAthlete ? ' selected' : '');
        div.innerHTML = `
            <strong>${athlete.name}</strong>
            <div class="athlete-stats">Speed: ${athlete.speed + gameManager.state.upgrades.speedBoost} | Endurance: ${athlete.endurance + gameManager.state.upgrades.enduranceBoost}</div>
        `;
        div.addEventListener('click', () => {
            selectedAthlete = athlete.id;
            renderPlayScreen();
        });
        athleteList.appendChild(div);
    });

    // Distance selection
    document.querySelectorAll('.btn-distance').forEach(btn => {
        btn.addEventListener('click', () => {
            selectedDistance = parseInt(btn.dataset.distance);
            document.querySelectorAll('.btn-distance').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
        });
    });

    // Start race
    startBtn.addEventListener('click', async () => {
        if (!selectedDistance) {
            alert('Please select a distance!');
            return;
        }
        startBtn.disabled = true;
        const raceDisplay = document.getElementById('race-display');
        raceDisplay.style.display = 'block';

        const athlete = ATHLETES.find(a => a.id === selectedAthlete);
        document.getElementById('race-athlete').textContent = athlete.name;
        document.getElementById('race-distance').textContent = selectedDistance + 'm';

        // Simulate race animation
        await new Promise(resolve => setTimeout(resolve, 2000));

        const result = await gameManager.runRace(selectedAthlete, selectedDistance);
        const resultDiv = document.getElementById('race-result');
        resultDiv.innerHTML = `
            ${result.result}<br>
            Time: ${result.time}<br>
            ${result.reward > 0 ? `Reward: +${result.reward} 💰` : ''}
        `;

        setTimeout(() => {
            renderScreen('start');
        }, 3000);
    });
}

// RECRUIT SCREEN
function renderRecruitScreen() {
    const recruitPool = document.getElementById('recruit-pool');
    const teamList = document.getElementById('team-list');
    document.getElementById('team-count').textContent = gameManager.state.team.length;

    // Available recruits
    gameManager.getAvailableRecruits().forEach(athlete => {
        const div = document.createElement('div');
        div.className = 'recruit-card';
        const canRecruit = gameManager.canRecruit(athlete.id);
        div.innerHTML = `
            <div class="recruit-info">
                <h4>${athlete.name}</h4>
                <div class="recruit-stats">Speed: ${athlete.speed} | Endurance: ${athlete.endurance}</div>
                <div class="recruit-stats">Cost: ${athlete.cost} 💰</div>
            </div>
            <button class="recruit-btn" ${!canRecruit ? 'disabled' : ''}>RECRUIT</button>
        `;
        const btn = div.querySelector('.recruit-btn');
        btn.addEventListener('click', () => {
            if (gameManager.recruitAthlete(athlete.id)) {
                renderRecruitScreen();
            } else {
                alert('Cannot recruit this athlete!');
            }
        });
        recruitPool.appendChild(div);
    });

    // Current team
    gameManager.getTeam().forEach(athlete => {
        const div = document.createElement('div');
        div.className = 'team-member';
        div.innerHTML = `
            <div class="team-member-name">${athlete.name}</div>
            <div class="team-member-stats">Speed: ${athlete.speed + gameManager.state.upgrades.speedBoost}</div>
            <div class="team-member-stats">Endurance: ${athlete.endurance + gameManager.state.upgrades.enduranceBoost}</div>
        `;
        teamList.appendChild(div);
    });
}

// SPONSOR SCREEN
function renderSponsorScreen() {
    const missionsList = document.getElementById('missions-list');

    gameManager.state.missions.forEach(mission => {
        const div = document.createElement('div');
        div.className = 'mission-card';
        const isCompleted = mission.completed;
        div.innerHTML = `
            <div class="mission-info">
                <h4>${mission.name}</h4>
                <p>${mission.description}</p>
                <div class="mission-reward">Reward: ${mission.reward} 💰</div>
            </div>
            <button class="mission-btn" ${isCompleted ? 'disabled' : ''}>CLAIM</button>
        `;
        const btn = div.querySelector('.mission-btn');
        btn.addEventListener('click', () => {
            if (gameManager.completeMission(mission.id)) {
                renderScreen('start');
            } else {
                alert('Mission not available!');
            }
        });
        missionsList.appendChild(div);
    });
}

// SHOP SCREEN
function renderShopScreen() {
    const shopItems = document.getElementById('shop-items');

    SHOP_UPGRADES.forEach(upgrade => {
        const div = document.createElement('div');
        div.className = 'shop-item';
        const canBuy = gameManager.canBuyUpgrade(upgrade.id);
        const purchaseCount = gameManager.getUpgradePurchaseCount(upgrade.id);
        div.innerHTML = `
            <div class="item-info">
                <h4>${upgrade.name}</h4>
                <p class="item-description">${upgrade.description}</p>
                <div class="item-level">Level: ${purchaseCount + 1}/${upgrade.maxLevel}</div>
            </div>
            <div>
                <div class="item-price">${upgrade.cost} 💰</div>
                <button class="shop-btn" ${!canBuy ? 'disabled' : ''}>BUY</button>
            </div>
        `;
        const btn = div.querySelector('.shop-btn');
        btn.addEventListener('click', () => {
            if (gameManager.buyUpgrade(upgrade.id)) {
                renderScreen('start');
            } else {
                alert('Cannot buy this upgrade!');
            }
        });
        shopItems.appendChild(div);
    });
}