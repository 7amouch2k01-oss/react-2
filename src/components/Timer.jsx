import React from 'react';
import '../styles/Timer.css';

// Timer component displays elapsed time and control buttons for pause, resume, and reset.
class Timer extends React.Component {
  // Helper method to format elapsed seconds into HH:MM:SS string.
  formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${hours.toString().padStart(2, '0')}:${minutes
      .toString()
      .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  render() {
    // Destructure props passed from parent component.
    const { elapsedTime, isRunning, onPause, onResume, onReset } = this.props;

    return (
      <div className="timer-container">
        <div className="timer-display">
          {/* Display the label and formatted elapsed time */}
          <p className="timer-label">Time Since Component Mounted</p>
          <p className="timer-time">{this.formatTime(elapsedTime)}</p>
          <p className="timer-format">(hours:minutes:seconds)</p>
        </div>

        <div className="timer-status">
          {/* Show running/paused status with corresponding styling */}
          <span className={`status-badge ${isRunning ? 'running' : 'paused'}`}>
            {isRunning ? '▶ Running' : '⏸ Paused'}
          </span>
        </div>

        <div className="timer-controls">
          {/* Pause button is only enabled when the timer is running */}
          <button
            className="btn btn-pause"
            onClick={onPause}
            disabled={!isRunning}
          >
            Pause
          </button>

          {/* Resume button is only enabled when the timer is paused */}
          <button
            className="btn btn-resume"
            onClick={onResume}
            disabled={isRunning}
          >
            Resume
          </button>

          {/* Reset button resets the elapsed time regardless of running state */}
          <button className="btn btn-reset" onClick={onReset}>
            Reset
          </button>
        </div>
      </div>
    );
  }
}

export default Timer;
