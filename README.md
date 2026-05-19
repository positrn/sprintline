# 🏃 Sprint Line - The Ultimate Sprinting Game

A fun browser-based racing game where you recruit real sprinter athletes and compete in sprint races to earn currency and build the ultimate team!

## 🎮 Game Features

### 📱 Main Menu (Start Screen)
- View your current currency balance
- Access 4 main game modes via buttons

### 🏃 Play - Race Mode
- **Select an athlete** from your team
- **Choose a distance**: 100m, 200m, or 400m
- **Race** and try to win!
- Each victory earns you currency based on distance
- 70% win rate keeps the game rewarding but challenging

### 👥 Recruit - Team Building
- Start with **Usain Bolt** (the GOAT)
- Recruit up to **6 athletes total**
- Real sprinters with unique stats:
  - Yohan Blake (Speed: 88, Endurance: 85)
  - Asafa Powell (Speed: 87, Endurance: 84)
  - Tyson Gay (Speed: 86, Endurance: 85)
  - Naftali Williams (Speed: 85, Endurance: 80)
  - Justin Gatlin (Speed: 86, Endurance: 88)
- Each athlete has different speed/endurance stats
- More expensive athletes are generally better

### 📋 Sponsor - Mission System
Complete missions to earn bonus currency:
1. **Win a 100m Race** - 100 💰
2. **Win a 200m Race** - 150 💰
3. **Win a 400m Race** - 200 💰
4. **Recruit 3 Athletes** - 250 💰
5. **Win 5 Races Total** - 500 💰

Missions auto-complete when conditions are met, but you must manually claim the reward!

### 🛍️ Shop - Upgrades
Buy permanent upgrades that boost ALL athletes:
- **Speed Boost** (Levels 1-3): +5/+10 speed for all athletes
- **Endurance Boost** (Levels 1-3): +5/+10 endurance for all athletes
- Each upgrade can be purchased up to its max level
- Upgrades persist throughout your game

## 🎮 Gameplay Loop

1. Start with 1,000 💰 and Usain Bolt
2. Play races to earn currency (50-200 💰 per race)
3. Recruit better athletes to increase win chances
4. Complete missions for bonus currency
5. Buy upgrades to boost your entire team
6. Repeat to build the ultimate sprinting team!

## 💾 Save System

- **Auto-saves every 5 seconds** to browser localStorage
- **Persists on page refresh** - your progress is safe!
- Close and reopen the game to resume where you left off

## 🚀 Getting Started

1. Clone this repository:
   ```bash
   git clone https://github.com/positrn/sprintline.git
   cd sprintline
   ```

2. Open `index.html` in your web browser

3. Start playing!

## 📊 Game Stats

- **Starting Currency**: 1,000 💰
- **Team Size**: 1-6 athletes
- **Race Win Rate**: 70% (with variability)
- **Athlete Cost Range**: Free (starter) to 500 💰
- **Shop Item Prices**: 300-600 💰
- **Mission Rewards**: 100-500 💰

## 🛠️ Technologies Used

- **HTML5** - Game structure and templates
- **CSS3** - Beautiful gradients, animations, and responsive design
- **Vanilla JavaScript** - Game logic and state management
- **LocalStorage** - Game persistence

## 📁 File Structure

```
sprintline/
├── index.html        # Game templates and structure
├── css/
│   └── style.css     # All styling and animations
├── js/
│   ├── data.js       # Game constants and athlete data
│   ├── game.js       # GameManager with core logic
│   ├── ui.js         # Screen rendering and events
│   └── main.js       # Initialization and auto-save
└── README.md         # This file
```

## 🎨 Design Features

- **Beautiful gradients** on all buttons and screens
- **Smooth animations** for screen transitions and race runs
- **Responsive design** works on mobile and desktop
- **Intuitive UI** with clear visual feedback
- **Color-coded buttons** for easy navigation

## 🏆 Tips for Playing

1. **Early Game**: Focus on winning races to build currency
2. **Mid Game**: Recruit better athletes to increase win rate
3. **Late Game**: Buy upgrades and max out your team
4. **Complete Missions**: Don't forget to claim mission rewards!
5. **Recruit Strategically**: Different athletes have different strengths

## 🐛 Known Features

- Race simulation includes realistic variability (±5% time variance)
- Athlete stats are enhanced by shop upgrades
- Multiple purchases of same upgrade stack bonuses

## 🔮 Future Expansion Ideas

- Sound effects and background music
- Tournament mode with multiple races
- Difficulty levels (Easy/Normal/Hard)
- Leaderboards and achievements
- More athletes and countries
- Custom athlete names
- Training system
- Special events

## 📝 License

Free to use and modify!

## 👤 Author

Created with ❤️ for sprint enthusiasts!

---

**Enjoy building your dream sprint team! 🏃💨**