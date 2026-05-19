// Game Constants and Data

const ATHLETES = [
    { id: 1, name: 'Usain Bolt', speed: 95, endurance: 90, cost: 0, starter: true },
    { id: 2, name: 'Yohan Blake', speed: 88, endurance: 85, cost: 400 },
    { id: 3, name: 'Asafa Powell', speed: 87, endurance: 84, cost: 400 },
    { id: 4, name: 'Tyson Gay', speed: 86, endurance: 85, cost: 450 },
    { id: 5, name: 'Naftali Williams', speed: 85, endurance: 80, cost: 500 },
    { id: 6, name: 'Justin Gatlin', speed: 86, endurance: 88, cost: 450 },
];

const MISSIONS = [
    { id: 1, name: 'Win a 100m Race', description: 'Complete one 100m race', type: 'race-100', reward: 100, completed: false },
    { id: 2, name: 'Win a 200m Race', description: 'Complete one 200m race', type: 'race-200', reward: 150, completed: false },
    { id: 3, name: 'Win a 400m Race', description: 'Complete one 400m race', type: 'race-400', reward: 200, completed: false },
    { id: 4, name: 'Recruit 3 Athletes', description: 'Recruit 3 athletes to your team', type: 'recruit-3', reward: 250, completed: false },
    { id: 5, name: 'Championship Sprint', description: 'Win 5 races total', type: 'win-5-races', reward: 500, completed: false },
];

const SHOP_UPGRADES = [
    { id: 1, name: 'Speed Boost Level 1', description: '+5 Speed for all athletes', stat: 'speed', value: 5, cost: 300, level: 1, maxLevel: 3 },
    { id: 2, name: 'Endurance Boost Level 1', description: '+5 Endurance for all athletes', stat: 'endurance', value: 5, cost: 300, level: 1, maxLevel: 3 },
    { id: 3, name: 'Advanced Training', description: '+10 Speed for all athletes', stat: 'speed', value: 10, cost: 600, level: 2, maxLevel: 3 },
    { id: 4, name: 'Elite Conditioning', description: '+10 Endurance for all athletes', stat: 'endurance', value: 10, cost: 600, level: 2, maxLevel: 3 },
];

const GAME_STATE = {
    currency: 1000,
    team: [1], // Start with Usain Bolt
    races: 0,
    winsTotal: 0,
    missions: JSON.parse(JSON.stringify(MISSIONS)),
    upgrades: {
        speedBoost: 0,
        enduranceBoost: 0,
    },
    shopPurchases: {}, // Track which upgrades have been bought
};