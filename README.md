# CampusStore

A mobile app for browsing campus essentials: stationery, snacks, study gear, bottles and room essentials.
Built with Expo, React Native and TypeScript. This app is for browsing only. It has no checkout or payments.

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go (Android/iOS), or press `a` to open the Android emulator.

## Tech

- Expo SDK 58, React Native, TypeScript (TSX)
- Expo Router (file-based routes in `src/app/`)
- Native RN components and `StyleSheet` only, with no UI libraries

## Project structure

```
src/app/_layout.tsx   Root Stack layout (header hidden)
src/app/index.tsx     CampusStore Home screen
docs/screenshots/     Milestone screenshots
docs/a1-demo.mp4      Assignment 1 demo video
```

## Milestones

### Assignment 1: Static home shell (tag `assignment-1`)

Changes:
- Set up the Expo + TypeScript project with Expo Router (`src/app/`).
- Built the **CampusStore Home** screen inside a `SafeAreaView`.
- Header: logo badge, app name **CampusStore**, tagline *"Ready for your next class"*, and a horizontal
  `flexDirection: 'row'` location bar (North Campus · Hostel Block C) with an "Open" pill.
- Search `TextInput` (uncontrolled for now) with the placeholder *"Search notebooks, snacks, bottles, lamps…"*.
- `ScrollView` with a **Shop by Category** title, intro text, an "Exam week ready" info banner,
  "How CampusStore works" steps, and counter hours.
- All styles are in one `StyleSheet.create` with a small colour palette (navy / amber / cream) for good contrast.
- All text is inside `<Text>`. No raw text sits directly in a `View`.
- Tested on a Pixel emulator at full size and at a small 720×1280 size. The location bar stacks
  its label above the value so it stays readable, and the content scrolls.

| Home | Small phone |
| --- | --- |
| ![Home](docs/screenshots/a1-home.png) | ![Small phone](docs/screenshots/a1-small-phone.png) |

Demo: [`docs/a1-demo.mp4`](docs/a1-demo.mp4)
