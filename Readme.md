# Student Schedule App — React Native (Expo)

A clean university schedule app built with React Native and Expo. Displays daily courses with type badges, a today overview panel, category filters, and a course details screen — with full dark/light mode support.

---

## Screenshots

![DarkHome](screenshots/DarkHome.png)
![DarkDetails](screenshots/DarkDetails.png)
![LightHome](screenshots/LightHome.png)
![LightDetails](screenshots/LightDetails.png)

---

## Features

- Personalized greeting with student name
- Today's overview panel (classes, assignments, homework count)
- Horizontal category filter bar (Today, Exams, Project, Courses, etc.)
- Scrollable course list with lecture/lab badges
- Tap any course to navigate to its details screen
- Dark / Light mode toggle with a moon button
- Bottom navigation bar (Home, AI, Direct, Settings)
- Global task state managed via React Context API

---

## Project Structure

```
├── App.js                      # Root — Context provider + Stack navigator
├── context/
│   └── TaskContext.jsx         # Task context (createContext + default values)
├── screens/
│   ├── HomeScreen.jsx          # Main screen with overview, filters, and course list
│   └── DetailsScreen.jsx       # Course detail screen (receives params from navigation)
└── components/
    └── Card.jsx                # Reusable image card component
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- Expo Go app on your phone, or an Android/iOS emulator

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/student-schedule-app.git
   cd student-schedule-app
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Install required packages**

   ```bash
   npx expo install @react-navigation/native @react-navigation/native-stack
   npx expo install react-native-screens react-native-safe-area-context
   npx expo install @expo/vector-icons
   ```

4. **Start the app**

   ```bash
   npx expo start
   ```

   Scan the QR code with Expo Go, or press `a` for Android / `i` for iOS.

---

## How It Works

### `App.js` (Root)

Sets up the `TaskContext.Provider` with `tasks`, `addTask`, and `clearTask` state. Wraps the app in `NavigationContainer` with a stack navigator containing two screens: `Home` and `Details`.

### `HomeScreen.jsx`

The main screen. Uses `useState` for dark/light mode toggling. Reads from `TaskContext` via `useContext`. Renders the greeting header, today's overview stats, horizontal category pills, and a scrollable course list. Each course card is pressable and navigates to `DetailsScreen` passing `title`, `time`, and `type` as route params.

### `DetailsScreen.jsx`

Receives course data via `route.params` and displays it in a styled card. Includes a back button that navigates back to `Home`.

### `Card.jsx`

A reusable component for displaying an image with a label below it — used for category or featured content cards.

### Dark / Light Mode

Implemented locally in `HomeScreen` using a `dark` boolean state. All colors are conditionally applied inline based on this flag.

---

## Dependencies

| Package                          | Purpose                                        |
| -------------------------------- | ---------------------------------------------- |
| `expo`                           | Development toolchain                          |
| `react-native`                   | Core mobile framework                          |
| `@react-navigation/native`       | Navigation container                           |
| `@react-navigation/native-stack` | Stack navigator                                |
| `@expo/vector-icons`             | Entypo, FontAwesome, Ionicons, AntDesign icons |

---

## Possible Improvements

- Connect course data to a real API or local database
- Make category filters actually filter the course list
- Persist dark mode preference using AsyncStorage
- Add ability to add/edit courses via the TaskContext

---

## Author

**Maysam Bradiya**  
Junior Frontend & Mobile Developer  
[GitHub](https://github.com/MaysamMB) · [LinkedIn](https://www.linkedin.com/in/maysam-baradiya-589757347/)

---

## License

This project is open source and available under the [MIT License](LICENSE).
