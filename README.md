# React Class Component - Profile Showcase

A simple React application demonstrating class-based components, state management, lifecycle methods, and pause/resume timer functionality.

## Project Structure

```
src/
├── components/
│   ├── Profile.jsx      # Profile display component
│   └── Timer.jsx        # Timer component with pause/resume controls
├── data/
│   └── personData.js    # Sample person data
├── styles/
│   ├── Profile.css      # Profile component styles
│   └── Timer.css        # Timer component styles
├── App.js               # Main class-based component
├── App.css              # App container styles
└── index.js             # React entry point
```

## Features

- **Class-Based Component**: App.js is a class-based React component using `React.Component`
- **State Management**: Manages person data, profile visibility, elapsed time, and timer running state
- **Profile Toggle**: Show/hide profile with smooth animations
- **Lifecycle Methods**: 
  - `componentDidMount()`: Starts the timer when component mounts
  - `componentWillUnmount()`: Cleans up interval to prevent memory leaks
- **Timer Controls**:
  - **Pause**: Stops the timer and updates status to "Paused"
  - **Resume**: Resumes the timer from where it was paused
  - **Reset**: Resets the timer to 00:00:00 and restarts counting
- **Time Format**: Displays time in HH:MM:SS format

## Installation & Setup

1. Navigate to the project directory:
```bash
cd react-checkpoint
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The app will open in your browser at `http://localhost:3000`

## How to Use

1. **Show Profile**: Click the "Show Profile" button to reveal the person's profile card
2. **Hide Profile**: Click the "Hide Profile" button to hide the profile card
3. **Pause Timer**: Click the "Pause" button to pause the timer
4. **Resume Timer**: Click the "Resume" button to continue the timer from where it was paused
5. **Reset Timer**: Click the "Reset" button to reset the timer to 00:00:00

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Runs the test suite
- `npm eject` - Ejects from Create React App (irreversible)

## Technologies Used

- **React 18**: JavaScript library for building user interfaces
- **JavaScript ES6+**: Modern JavaScript features
- **CSS3**: Styling with animations and transitions
- **Create React App**: Zero-configuration React setup

## Key Concepts Demonstrated

- Class-based components and lifecycle methods
- State management with `setState()`
- Event handling with arrow functions
- Conditional rendering
- Component composition
- CSS animations and transitions
- setInterval and clearInterval for timer functionality
