# 💎 Mines Game - Stake.com Style

A modern, fully-featured Mines game built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion. Experience the thrill of finding gems while avoiding mines, just like on Stake.com!

## ✨ Features

### 🎮 Core Gameplay
- **5x5 Grid**: Interactive game board with 25 tiles
- **Configurable Mines**: Choose between 1-20 mines for different difficulty levels
- **Real-time Multipliers**: Dynamic payout calculations based on risk and revealed tiles
- **Win/Loss Detection**: Smart game state management with instant feedback

### 🎨 User Interface
- **Modern Design**: Sleek, dark theme with gradient backgrounds
- **Smooth Animations**: Framer Motion animations for every interaction
- **Responsive Layout**: Works perfectly on desktop and mobile devices
- **Visual Feedback**: Glowing effects, particle animations, and state indicators

### 🔊 Audio Experience
- **Sound Effects**: Custom Web Audio API sounds for clicks, reveals, explosions, and wins
- **Sound Toggle**: Enable/disable audio effects in settings
- **Contextual Audio**: Different sounds for different game events

### 💰 Betting System
- **Flexible Betting**: Set custom bet amounts or use quick-bet buttons
- **Balance Management**: Track your virtual balance with visual indicators
- **Cashout Feature**: Secure your winnings at any time during gameplay
- **Risk Assessment**: Visual risk level indicators (Low/Medium/High)

### 📊 Statistics Tracking
- **Game History**: Track total games played and won
- **Win Rate**: Calculate and display win percentage
- **Best Multiplier**: Remember your highest achievement
- **Balance Tracking**: Monitor gains/losses with percentage indicators

### ⚙️ Settings & Customization
- **Sound Controls**: Toggle audio on/off
- **Statistics Reset**: Clear your game history
- **Theme Support**: Ready for multiple theme implementations
- **Responsive Controls**: Optimized for both touch and click interactions

## 🚀 Getting Started

### Prerequisites
- Node.js 18.0 or later
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/mines-game.git
cd mines-game
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. Start the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to play!

## 🎯 How to Play

1. **Set Your Bet**: Choose your bet amount using the input field or quick-bet buttons
2. **Configure Mines**: Adjust the number of mines (1-20) using the slider or preset buttons
3. **Start Game**: Click "Start Game" to begin and deduct your bet from your balance
4. **Reveal Tiles**: Click on tiles to reveal gems (💎) or mines (💣)
5. **Watch Your Multiplier**: Each revealed gem increases your potential payout
6. **Cash Out**: Secure your winnings anytime, or risk it all for higher multipliers
7. **Avoid Mines**: Hit a mine and lose your bet, but win big by finding all gems!

## 🛠️ Technical Stack

### Frontend Framework
- **Next.js 15**: Latest React framework with App Router
- **React 19**: Modern React with latest features
- **TypeScript**: Full type safety and development experience

### Styling & UI
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Smooth animations and interactions
- **Lucide React**: Beautiful, customizable icons

### Audio
- **Web Audio API**: Custom sound effects without external files
- **Dynamic Sound Generation**: Procedural audio for different game events

### Development Tools
- **ESLint**: Code linting and formatting
- **PostCSS**: CSS processing and optimization
- **TypeScript Config**: Optimized for Next.js development

## 📱 Browser Compatibility

- ✅ Chrome 88+
- ✅ Firefox 85+
- ✅ Safari 14+
- ✅ Edge 88+

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by the Mines game on [Stake.com](https://stake.com)
- Built with modern web technologies and best practices
- Sound effects generated using Web Audio API
- UI animations powered by Framer Motion

## 🔧 Environment Variables

No environment variables are required for basic functionality. The game runs entirely client-side.

## 📦 Build & Deploy

### Build for Production
```bash
npm run build
```

### Deploy on Vercel
The easiest way to deploy is using the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/mines-game)

---

**Made with ❤️ using Next.js** • **Play Responsibly** • **Have Fun!** 🎮
