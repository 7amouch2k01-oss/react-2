import React from 'react';
import Profile from './components/Profile';
import Timer from './components/Timer';
import personData from './data/personData';
import './App.css';

// Main application component responsible for showing the profile card and timer controls.
class App extends React.Component {
  constructor(props) {
    super(props);

    // Local state includes profile data, visibility flag, elapsed time, and running state.
    this.state = {
      person: personData,
      show: false,
      elapsedTime: 0,
      isRunning: true,
    };

    // Store the interval ID so it can be cleared later.
    this.intervalId = null;
  }

  componentDidMount() {
    // Start the timer once the component is mounted.
    this.startTimer();
  }

  componentWillUnmount() {
    // Clean up the interval to avoid memory leaks.
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  startTimer = () => {
    // Prevent multiple intervals from being scheduled at the same time.
    if (!this.intervalId) {
      this.intervalId = setInterval(() => {
        this.setState((prevState) => ({
          elapsedTime: prevState.elapsedTime + 1,
        }));
      }, 1000);
    }
  };

  pauseTimer = () => {
    // Stop the timer interval and set the running flag to false.
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.setState({ isRunning: false });
  };

  resumeTimer = () => {
    // Resume the timer by setting the running state and starting the interval again.
    this.setState({ isRunning: true });
    this.startTimer();
  };

  resetTimer = () => {
    // Reset elapsed time to zero and restart the timer.
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.setState({ elapsedTime: 0, isRunning: true });
    this.startTimer();
  };

  toggleShow = () => {
    // Toggle whether the profile card is visible.
    this.setState((prevState) => ({
      show: !prevState.show,
    }));
  };

  render() {
    const { person, show, elapsedTime, isRunning } = this.state;

    return (
      <div className="app-container">
        <div className="app-content">
          <div className="header">
            <h1 className="title">Profile Showcase</h1>
            <p className="subtitle">Click the button to reveal the profile</p>
          </div>

          {/* Toggle button section controls profile visibility. */}
          <div className="toggle-section">
            <button
              className={`toggle-btn ${show ? 'hide' : 'show'}`}
              onClick={this.toggleShow}
            >
              {show ? 'Hide Profile' : 'Show Profile'}
            </button>
          </div>

          {/* Conditionally rendered profile card component. */}
          <Profile person={person} show={show} />

          {/* Timer component receives state and callbacks from App. */}
          <Timer
            elapsedTime={elapsedTime}
            isRunning={isRunning}
            onPause={this.pauseTimer}
            onResume={this.resumeTimer}
            onReset={this.resetTimer}
            show={show}
          />
        </div>
      </div>
    );
  }
}

export default App;
