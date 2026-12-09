# SAIJ Mountain Lodge

React Native mobile application for **SAIJ Mountain Lodge by Mantis**, built with **React Native `0.88.1`**, **React `19.3.0`**, **TypeScript**, and **React Navigation v7**.

---

## Features

- **Home**: Hero image carousel, quick-access category cards (*Experiences*, *Dining*, *Wellness*, *Trails*, *Lodges*), *Highlights* list, and floating bottom navigation bar.
- **Experiences & Booking Flow**: Search and filter experiences by category, view full experience details (description, duration, location, inclusions, gallery), pick date/time/guests, review booking summary, and confirm booking.
- **Dining & Table Reservations**: Browse restaurant venues (*ROOTS by Syrco*, *Mountain Goat*, *LOAF*, *Mountain Pool*), view ambience galleries, menus, and operating hours, and reserve a table with service period, date/time, guest count, and special requests.
- **In-Room Dining & Cart**: Filter dishes by category (*Starters*, *Mains*, *Desserts*, *Beverages*), customize size and add-ons, manage quantities in a shared cart, enter lodge number, and place room-folio orders.
- **Wellness**: Overview, image gallery with full-screen preview, and concierge/consultation actions.
- **Settings & Account**: Profile editing, language selection (*English* / *العربية*), push notification toggle, FAQs accordion, *SAIJ Stories* reader with search and category filters, *Terms & Conditions / Privacy Policy*, and *Log Out* / *Delete Account* confirmations.
- **Inbox**: *Notifications* and *Chat* screens accessible from the Home header.

---

## Tech Stack

- **Framework**: React Native `0.88.1` (New Architecture enabled)
- **Language**: TypeScript
- **Navigation**: `@react-navigation/native`, `@react-navigation/bottom-tabs`
- **Safe Area & Screens**: `react-native-safe-area-context`, `react-native-screens`
- **State**: React Context (`InRoomCartContext`)
- **Testing & Linting**: Jest, ESLint, Prettier

---

## Project Structure

```text
Project/
├── App.tsx
├── package.json
├── android/
├── ios/
└── src/
    ├── assets/images/                        # Local images and icons
    ├── components/
    │   ├── BottomNavBar.tsx
    │   ├── CalendarDatePicker.tsx
    │   ├── EmptyStateHeaderScreen.tsx
    │   ├── Icons.tsx
    │   └── TimeSlotPickerModal.tsx
    ├── context/
    │   └── InRoomCartContext.tsx
    ├── data/
    │   ├── dining.ts
    │   └── experiences.ts
    ├── navigation/
    │   ├── RootNavigator.tsx
    │   └── types.ts
    └── screens/
        ├── BookingConfirmedScreen.tsx
        ├── BookingSummaryScreen.tsx
        ├── ChangeLanguageScreen.tsx
        ├── ChatScreen.tsx
        ├── ComingSoonScreen.tsx
        ├── DiningBookingSummaryScreen.tsx
        ├── DiningDetailScreen.tsx
        ├── DiningScreen.tsx
        ├── EditProfileScreen.tsx
        ├── ExperienceDetailScreen.tsx
        ├── ExperiencesScreen.tsx
        ├── FaqScreen.tsx
        ├── HomeScreen.tsx
        ├── InRoomDishDetailScreen.tsx
        ├── NotificationsScreen.tsx
        ├── OrderSummaryScreen.tsx
        ├── ReservationConfirmedScreen.tsx
        ├── SaijStoriesScreen.tsx
        ├── SelectDateTimeScreen.tsx
        ├── SelectReservationDetailsScreen.tsx
        ├── SettingsScreen.tsx
        ├── TermsPoliciesScreen.tsx
        └── WellnessScreen.tsx
```

---

## Getting Started

### Prerequisites

- Node.js `>= 22.11.0`
- React Native development environment ([Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment))

### Installation

```sh
npm install
```

For iOS, install CocoaPods dependencies:

```sh
bundle install
bundle exec pod install
```

### Running the App

```sh
# Start Metro bundler
npm start

# Run on Android
npx react-native run-android --active-arch-only

# Run on iOS
npm run ios
```
