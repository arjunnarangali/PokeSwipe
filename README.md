# PokéSwipe ⚡️🃏

A Tinder-style Pokémon discovery application built with **React Native** and **TypeScript**. Swipe right to build your dream team!

## 📱 Features

- **Swipe Interface**: Smooth, gesture-based interactions to Like (Right) or Dislike (Left) Pokémon.
- **Infinite Discovery**: Infinite scrolling pagination that automatically loads new Pokémon as you swipe.
- **Favorites Collection**: A dedicated "Liked" screen to view your collected Pokémon in a grid layout.
- **Persistent Storage**: Your likes and history are saved locally using `AsyncStorage`, so you never lose your team.
- **Dynamic Theming**: Full support for **Light** and **Dark** modes with a custom hand-drawn aesthetic.
- **Smooth Animations**: High-performance animations using `react-native-reanimated` (Card swiping, stack effects, spring physics).
- **Custom UI**: Unique hand-drawn design language with custom fonts and SVG assets.

## � Screenshots

| Light Mode ☀️ | Dark Mode 🌙 |
|:---:|:---:|
| <img src="screenshots/welcome_light.png" width="300" alt="Welcome Screen Light" /> | <img src="screenshots/welcome_dark.png" width="300" alt="Welcome Screen Dark" /> |
| **Welcome Screen** | **Welcome Screen** |
| <img src="screenshots/swipe_light.png" width="300" alt="Swipe Screen Light" /> | <img src="screenshots/swipe_dark.png" width="300" alt="Swipe Screen Dark" /> |
| **Swipe Interface** | **Swipe Interface** |
| <img src="screenshots/liked_light.png" width="300" alt="Liked Screen Light" /> | <img src="screenshots/liked_dark.png" width="300" alt="Liked Screen Dark" /> |
| **Favorites Collection** | **Favorites Collection** |

> **Note**: To update these screenshots, save your images in the `screenshots/` folder with the filenames specified above.

## �🛠 Tech Stack

- **Framework**: React Native (0.84)
- **Language**: TypeScript
- **Navigation**: React Navigation (Native Stack)
- **State Management**: React Context API
- **Animations**: React Native Reanimated 3
- **Gestures**: React Native Gesture Handler
- **Persistence**: @react-native-async-storage/async-storage
- **Networking**: Fetch API (Custom wrapper)
- **Assets**: React Native SVG

## 📂 Project Structure

The project follows a scalable, feature-based directory structure inside `src/`:

```
src/
├── api/            # API service functions (PokeAPI integration)
├── assets/         # Static assets (Fonts, Images)
├── components/     # Reusable UI components
│   ├── PokemonCard.tsx   # Core swipeable card component
│   ├── ThemeToggle.tsx   # Light/Dark mode switcher
│   └── TypeBadge.tsx     # Pokemon type indicators
├── context/        # Global State Providers
│   ├── PokemonContext.tsx # Manages Liked/Seen state & persistence
│   └── ThemeContext.tsx   # Manages App Theme state
├── hooks/          # Custom React Hooks
│   └── useTheme.ts        # Helper to access theme tokens
├── screens/        # Main Application Screens
│   ├── WelcomeScreen.tsx  # Landing/Tutorial screen
│   ├── SwipeScreen.tsx    # Main swiping interface
│   └── LikedScreen.tsx    # Grid view of favorites
├── theme/          # Design System
│   ├── colors.ts          # Color palettes for Light/Dark modes
│   └── typography.ts      # Font configurations
└── types/          # TypeScript interfaces & definitions
```

## 🚀 Key Implementation Details

### 1. Swipe Logic & Animations
The core swiping mechanic is implemented in `PokemonCard.tsx` using `react-native-gesture-handler` and `react-native-reanimated`.
- **Gesture Handling**: Tracks the user's finger movement (translation).
- **Interpolation**: Maps the horizontal drag distance to card rotation (swiping right tilts right).
- **Physics**: Uses `withSpring` for natural snap-back or fly-off animations.
- **Stack Effect**: Background layers are rendered behind the main card to simulate a physical deck depth.

### 2. State Management (Context API)
- **PokemonContext**: Acts as the single source of truth for user data. It wraps `AsyncStorage` operations, ensuring that `likedPokemon` and `seenIds` are loaded on startup and saved automatically on changes.
- **ThemeContext**: Provides the current theme object (`colors`, `isDark`) to all components, allowing for instant toggle between modes without reloading.

### 3. Infinite Pagination
- The `SwipeScreen` manages a queue of Pokémon.
- When the user swipes through cards, the app checks the remaining count.
- If the queue is low, it triggers `fetchPokemonList` to grab the next batch of 5 Pokémon, ensuring an endless stream without blocking the UI.

### 4. API Integration
- Uses the public **PokeAPI** (v2).
- `fetchPokemonList` handles fetching a list of results and then performs parallel requests to get detailed data (Images, Types, Abilities) for each Pokémon.

## 🏃‍♂️ How to Run

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Install iOS Pods** (macOS only):
   ```bash
   cd ios && pod install && cd ..
   ```

3. **Start Metro Bundler**:
   ```bash
   npm start
   ```

4. **Run on Simulator/Device**:
   - iOS: `npm run ios`
   - Android: `npm run android`

## 🎨 Theming

The app uses a defined color palette in `src/theme/colors.ts`.
- **Warm Colors**: Used for Types (Yellow/Orange)
- **Cool Colors**: Used for Abilities (Cyan/Blue)
- **Accent**: Pink for Hearts/Likes
- **Backgrounds**: Adaptive based on system theme or user toggle.

---
*Built with ❤️ for Pokemon Fans.*
