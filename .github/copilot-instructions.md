# Copilot Instructions: RN DTI Car Installment App

## Project Overview

A React Native Expo application for DTI car installment calculations. Single-screen flow app with file-based routing that will evolve to multi-screen navigation.

**Current Architecture:**

- **Routing**: Expo Router 6 with file-based routing in `app/` directory
- **Screens**: `index` (home), `input` (data entry), `result` (calculation output) - managed by `_layout.tsx` Stack navigation
- **Styling**: React Native built-in (View, Text) - no external UI library yet
- **Build**: Expo SDK 54 with new architecture enabled (`newArchEnabled: true` in app.json)

## Key Technical Stack

- **React Native 0.81.5** with React 19
- **Expo Router 6** (file-based routing via `app/` directory)
- **TypeScript** with strict mode enabled
- **Font**: Kanit (Thai-optimized) loaded via expo-google-fonts
- **Cross-platform**: Android, iOS, Web (via expo-web)

## File Structure & Conventions

```
app/
  _layout.tsx    → Root stack navigator (Screen definitions & font loading)
  index.tsx      → Home/landing screen
  input.tsx      → Form for DTI calculation inputs
  result.tsx     → Calculation results display
assets/images/   → Platform icons & splash screens
```

## Critical Development Patterns

### 1. Screen Navigation

All screens use [Expo Router Stack](https://docs.expo.dev/router/introduction/) defined in [app/\_layout.tsx](app/_layout.tsx):

- Add new screens as `.tsx` files in `app/` - automatically routed by filename
- Use `link` prop or navigate programmatically via `useRouter()` from expo-router
- Headers controlled via `Stack.Screen` options in `_layout.tsx`

### 2. Font Loading in Root Layout

[app/\_layout.tsx](app/_layout.tsx) manages custom font loading before rendering UI:

```tsx
const [fontsLoaded] = useFonts({
  Kanit_400Regular,
  Kanit_600SemiBold,
  Kanit_700Bold,
});
if (!fontsLoaded) return null; // Block rendering until fonts ready
SplashScreen.hideAsync(); // Hide splash when fonts load
```

**Critical**: Font loading must complete before rendering content to avoid layout shifts. All screens inherit these fonts.

### 3. TypeScript Configuration

- Path alias `@/*` resolves to root (use for imports if needed)
- Strict mode enabled (`"strict": true`) - enforce null checks and typing
- Extends expo/tsconfig.base for Expo-specific types

## Development Commands

```bash
npm start           # Start dev server (choose platform interactively)
npm run android     # Start Android emulator
npm run ios         # Start iOS simulator
npm run web         # Start web version
npm run lint        # Run ESLint (expo config)
npm run reset-project  # Reset to blank app (moves current to app-example/)
```

## Integration Points & Dependencies

### External Libraries (Key Ones)

- **@react-navigation/bottom-tabs**, **@react-navigation/native** - Tab navigation support (setup for future multi-tab layouts)
- **expo-haptics** - Haptic feedback for user interactions
- **react-native-reanimated**, **react-native-gesture-handler** - Animations & gesture support

### Build Configuration

- **React Compiler enabled** (`experiments.reactCompiler: true`) - Auto-optimize component rendering
- **Edge-to-edge on Android** - App uses full screen on Android (Adaptive Icon handling in app.json)

## Common Workflow Patterns

**Adding a New Screen:**

1. Create `app/newScreen.tsx` with default export function
2. Add `<Stack.Screen name="newScreen" options={{...}} />` in `_layout.tsx`
3. Navigate via `useRouter().push('newScreen')`

**Styling Approach:**
Currently no StyleSheet.create() wrapper used - using inline View/Text style props. When building forms/complex UIs, consider extracting styles to constants to avoid redundancy.

**Testing/Debugging:**

- Use `expo start` for fast reload (Fast Refresh enabled)
- Android/iOS simulators can be launched via respective npm commands
- Web version useful for quick iteration (reload faster than mobile)

## Known Issues & Quirks

- Font import in [app/\_layout.tsx](app/_layout.tsx) uses `"expo-google-fonts/ksnit"` (appears to be a typo for "kanit") - verify actual path if fonts don't load
- Screens in `app/` currently have placeholder UI (just "Input", "Result" text) - implement DTI calculator logic
