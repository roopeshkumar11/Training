# SAIJ Mountain Lodge — React Native App

Mobile application UI for **SAIJ Mountain Lodge by Mantis**, built with **React Native `0.88.1`**, **React `19.3.0`**, **TypeScript**, and **React Navigation v7**.

---

## Implemented Screens & Features

### 1. Home (`src/screens/HomeScreen.tsx`)
- **Reference Frame**: `402 × 1046`, `#FFFFFF` background.
- **Hero Banner Carousel**:
  - Horizontal swipeable `FlatList` (`pagingEnabled`, `nestedScrollEnabled`) displaying `hero-mountain.jpg` with rounded bottom corners (`32px`).
  - Top frosted circular action buttons (`icon-bell.png`, `icon-chat.png`, `icon-settings.png` at `44 × 45.13`) — tapping **Settings** navigates to `Settings`.
  - Centered `سيج / S A I J` branding, `Reserve Your Stay` button, and pagination indicator (`hero-dots.png`).
- **Your Time at SAIJ (`816.12 × 216` strip)**:
  - Horizontal `FlatList` (`153 × 216` cards) for **Experiences**, **Dining**, **Wellness**, **Trails**, and **Lodges**.
  - Tapping **Wellness** switches to the `Wellness` tab.
- **Highlights**: `Signature Dish`, `Jebel Jais Ridge Walk`, and `Walk the Farm` list rows.
- **Floating Bottom Navigation (`src/components/BottomNavBar.tsx`)**: Pill-shaped floating tab bar (`#EFEDE4`) with `#2A3630` active pill.

### 2. Wellness (`src/screens/WellnessScreen.tsx`)
- **Reference Frame**: `402 × 1336`, `#FFFFFF` background.
- **Top Header**: `402 × 132` `#EAE8DC` header with centered `Wellness` title.
- **Hero Banner**: `402 × 385` container at `top: 132px` displaying `wellness-hero.png` (`top: -18px` offset).
- **Overlapping Content Sheet (`402 × 817.34`, `top: 467.66px`, `30px` top radius)**:
  - Intro copy block (`370 × 233`) — *"Wellness that begins with you."*
  - **Gallery**: 3-column grid of 4 focal-framed images (`wellness-gallery-1.jpg` to `wellness-gallery-4.jpg`) with tap-to-preview full-screen modal.
  - **Action Cards**: `Connect on Whatsapp` and `Book a Consultation` cards with icon badges.

### 3. Settings (`src/screens/SettingsScreen.tsx`)
- **Reference Frame**: `402 × 874`, `#FFFFFF` background (floating bottom tab bar hidden).
- **Header (`402 × 290`, `#7C6A62`)**:
  - `32 × 32` Back button (`icon-back.png` at `top: 82px`, `left: 16px`, `borderRadius: 12`) and centered `Settings` title.
  - Translucent profile card (`SA` avatar, `Sarah Anderson`, `sarah@gmail.com`, and Edit pencil button navigating to `EditProfile`).
- **Push Notifications (`370 × 57` at `top: 313px`, `left: 16px`)**: `#EAE8DE` toggle row with interactive switch.
- **Menu List (`370 × 448`, 8 rows × `56px`)**: `Contact Us` (WhatsApp badge), `FAQs`, `SAIJ Stories`, `My Bookings`, `Change Language` (navigates to `ChangeLanguage`), `Terms & Policies` (navigates to `TermsPolicies`), `Log Out`, and `Delete Account`.

### 4. Edit Profile (`src/screens/EditProfileScreen.tsx`)
- **Reference Frame**: `402 × 874`, `#FFFFFF` background.
- `402 × 132` `#EAE8DC` header with Back button (`icon-back.png`) and `Edit Profile` title.
- `168 × 168` `SA` avatar circle with bottom-right camera badge (`CameraIcon`).
- Editable `First Name`, `Last Name`, `Email`, and `Phone` (`+971` UAE flag selector) fields, plus bottom `Save Changes` footer bar.

### 5. Change Language (`src/screens/ChangeLanguageScreen.tsx`)
- **Reference Frame**: `402 × 874`, `#FFFFFF` background.
- `402 × 132` `#EAE8DC` header with Back button and `Change Language` title.
- Interactive `English` (`UkFlagCircleIcon`) and `العربية` (`UaeFlagCircleIcon`) cards with selected `#EFE3DC` highlight, `#7C6A62` border, and checkmark badge, plus bottom `Save Changes` footer bar.

### 6. Terms & Conditions / Privacy Policy (`src/screens/TermsPoliciesScreen.tsx`)
- `402 × 132` `#EAE8DC` header with Back button and `Terms & Conditions` title.
- Two-tab switcher (**Terms & Conditions** | **Privacy Policy**) with `#4A3830` active underline indicator and scroll-to-top behavior.
- Complete scrollable legal sections (Sections 1–8 for Terms & Conditions, Sections 1–8 for Privacy Policy, dated `23 January 2026`).

---

## Navigation & Architecture

- **Navigator**: `src/navigation/RootNavigator.tsx` (`@react-navigation/bottom-tabs` with `backBehavior="history"` and `CustomFloatingTabBar`).
- **Typed Routes**: `src/navigation/types.ts` (`RootTabParamList`: `Home`, `Wellness`, `Settings`, `EditProfile`, `ChangeLanguage`, `TermsPolicies`).
- **Icons**: `src/components/Icons.tsx` — pure React Native View-based icons (no external icon/SVG native dependency required).
- **Android Integration**: `android/app/src/main/java/com/project/MainActivity.kt` overrides `onCreate(null)` for `react-native-screens`.

---

## Project Structure

```text
Project/
├── App.tsx
├── jest.config.js
├── android/app/src/main/java/com/project/MainActivity.kt
└── src/
    ├── assets/images/
    │   ├── hero-mountain.jpg
    │   ├── hero-dots.png
    │   ├── icon-back.png
    │   ├── icon-bell.png
    │   ├── icon-chat.png
    │   ├── icon-settings.png
    │   ├── card-experiences.png
    │   ├── card-dining.png
    │   ├── card-wellness.png
    │   ├── card-trails.png
    │   ├── card-lodges.png
    │   ├── wellness-hero.png
    │   ├── wellness-gallery-1.jpg
    │   ├── wellness-gallery-2.jpg
    │   ├── wellness-gallery-3.jpg
    │   ├── wellness-gallery-4.jpg
    │   └── btn-whatsapp.png
    ├── components/
    │   ├── BottomNavBar.tsx
    │   └── Icons.tsx
    ├── navigation/
    │   ├── RootNavigator.tsx
    │   └── types.ts
    └── screens/
        ├── HomeScreen.tsx
        ├── WellnessScreen.tsx
        ├── SettingsScreen.tsx
        ├── EditProfileScreen.tsx
        ├── ChangeLanguageScreen.tsx
        └── TermsPoliciesScreen.tsx
```

---

## Getting Started

### Prerequisites
- Node.js `>= 22.11.0`
- React Native development environment ([Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment))

### Install Dependencies

```sh
npm install
```

For iOS, also install CocoaPods after native dependency updates (`react-native-screens`, `react-native-safe-area-context`):

```sh
bundle install
bundle exec pod install
```

### Run the App

```sh
# Start Metro bundler
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios
```

### Verification Commands

```sh
# TypeScript type check
npx tsc --noEmit

# ESLint check
npm run lint

# Jest test suite
npm test
```
