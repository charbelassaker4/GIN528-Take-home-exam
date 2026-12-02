# PocketPantry

**Name:** Charbel Assaker
**Student ID:** 202400640
**Course:** GIN528 – Mobile Programming, Final Exam Part 1 (take-home)

## My three rules

| Rule | How I got it from my ID (202400640) | Value |
|---|---|---|
| A. Soon threshold | Last digit = **0** → table "0 or 5" | **2 days** |
| B. Sort order | Second-to-last digit = **4** → even | **By expiry date** (fewest days left first; same days left → name A–Z) |
| C. Extra field | 2+0+2+4+0+0+6+4+0 = **18**; 18 ÷ 3 = 6 remainder **0** | **Price** (number ≥ 0, shown as `3.50 USD`) |

Status rule: `daysLeft = expiry date − today` (calendar days).
`daysLeft < 0` → **Expired** (red) · `0 ≤ daysLeft ≤ 2` → **Soon** (amber) · `daysLeft > 2` → **OK** (green).

The rules live in one place: [`src/rules.js`](src/rules.js).

## Framework: React Native with Expo

I chose React Native (Expo) because:
- I already had Node.js installed and know JavaScript, so there was no large SDK to install.
- Expo gives a fast reload cycle and can run the app on a real phone (Expo Go) or the Android emulator.
- Jest (testing) works out of the box with the `jest-expo` preset.
- It builds an Android APK.

Libraries used:
- `@react-navigation/native-stack`: navigation between the List, Form and Detail screens
- `@react-native-async-storage/async-storage`: persistence on the phone
- `@react-native-community/datetimepicker`: native date picker
- `fetch` (built-in): Open Food Facts barcode lookup

## Project structure

```
App.js                    navigation + provider
src/rules.js              status rule, sort rule, validation, formatting (pure functions)
src/storage.js            load/save items with AsyncStorage
src/ItemsContext.js       shared item list; every change is saved
src/api.js                Open Food Facts barcode lookup
src/screens/ListScreen.js
src/screens/FormScreen.js   add + edit
src/screens/DetailScreen.js
__tests__/rules.test.js   automated tests
```

## How to run the app

Requirements: Node.js 20+, Android Studio with an emulator (or a phone).

```bash
npm install
npx expo run:android      # builds and opens the app on the running emulator / connected phone
```

or `npx expo start` and press `a` (Android emulator).

## How to run the tests

```bash
npm test
```

Tests cover: status for −1, 0, 2 (threshold) and 3 (threshold + 1) days; sort by days left; the tie-break (same days → A–Z); and form validation.

## Screenshots

| List | Add / Edit (validation) | Detail | Delete dialog |
|---|---|---|---|
| ![List](screenshots/list.png) | ![Form](screenshots/form.png) | ![Detail](screenshots/detail.png) | ![Delete](screenshots/delete.png) |

| Empty list | Barcode found | Product not found |
|---|---|---|
| ![Empty](screenshots/empty.png) | ![Found](screenshots/lookup-found.png) | ![Not found](screenshots/lookup-notfound.png) |

## One thing I would improve

Add a camera barcode scanner (`expo-camera`) so the user does not have to type the barcode, plus a local notification the day an item becomes "Soon".
