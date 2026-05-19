// Game Manager - Core Game Logic

class GameManager {
    constructor() {
        this.state = GAME_STATE;
    }

    // RACE LOGIC
    async runRace(athleteId, distance) {
        const athlete = ATHLETES.find(a => a.id === athleteId);
        if (!athlete) return { result: 'Error: Athlete not found' };

        // Apply upgrades to athlete stats
        const enhancedSpeed = athlete.speed + this.state.upgrades.speedBoost;
        const enhancedEndurance = athlete.endurance + this.state.upgrades.enduranceBoost;

        // Simulate race
        let baseTime = 100 / (enhancedSpeed / 100) * (distance / 100);
        const variability = Math.random() * 0.1 - 0.05; // ±5% variability
        const finalTime = baseTime * (1 + variability);

        const raceWon = Math.random() > 0.3; // 70% win rate

        this.state.races++;

        if (raceWon) {
            this.state.winsTotal++;
            const reward = Math.floor(distance / 2);
            this.state.currency += reward;
            this.checkMissionProgress('race-' + distance);
            this.checkMissionProgress('win-5-races');
            return {
                result: '🏆 YOU WIN!',
                time: finalTime.toFixed(2) + 's',
                reward: reward,
                won: true,
            };
        } else {
            return {
                result: '❌ You lost this race',
                time: finalTime.toFixed(2) + 's',
                reward: 0,
                won: false,
            };
        }
    }

    // RECRUIT LOGIC
    canRecruit(athleteId) {
        if (this.state.team.length >= 6) return false;
        if (this.state.team.includes(athleteId)) return false;
        const athlete = ATHLETES.find(a => a.id === athleteId);
        return this.state.currency >= athlete.cost;
    }

    recruitAthlete(athleteId) {
        if (!this.canRecruit(athleteId)) return false;
        const athlete = ATHLETES.find(a => a.id === athleteId);
        this.state.currency -= athlete.cost;
        this.state.team.push(athleteId);
        this.checkMissionProgress('recruit-3');
        return true;
    }

    // MISSION LOGIC
    checkMissionProgress(type) {
        const mission = this.state.missions.find(m => m.type === type);
        if (mission && !mission.completed) {
            mission.completed = true;
        }
    }

    completeMission(missionId) {
        const mission = this.state.missions.find(m => m.id === missionId);
        if (!mission || mission.completed) return false;
        mission.completed = true;
        this.state.currency += mission.reward;
        return true;
    }

    // SHOP LOGIC
    canBuyUpgrade(upgradeId) {
        const upgrade = SHOP_UPGRADES.find(u => u.id === upgradeId);
        if (!upgrade) return false;
        const purchaseCount = this.state.shopPurchases[upgradeId] || 0;
        return this.state.currency >= upgrade.cost && purchaseCount < upgrade.maxLevel;
    }

    buyUpgrade(upgradeId) {
        if (!this.canBuyUpgrade(upgradeId)) return false;
        const upgrade = SHOP_UPGRADES.find(u => u.id === upgradeId);
        this.state.currency -= upgrade.cost;
        this.state.shopPurchases[upgradeId] = (this.state.shopPurchases[upgradeId] || 0) + 1;

        // Apply upgrade
        if (upgrade.stat === 'speed') {
            this.state.upgrades.speedBoost += upgrade.value;
        } else if (upgrade.stat === 'endurance') {
            this.state.upgrades.enduranceBoost += upgrade.value;
        }
        return true;
    }

    // GETTERS
    getTeam() {
        return this.state.team.map(id => ATHLETES.find(a => a.id === id));
    }

    getAvailableRecruits() {
        return ATHLETES.filter(a => !this.state.team.includes(a.id) && !a.starter);
    }

    getUpgradePurchaseCount(upgradeId) {
        return this.state.shopPurchases[upgradeId] || 0;
    }
}

const gameManager = new GameManager();