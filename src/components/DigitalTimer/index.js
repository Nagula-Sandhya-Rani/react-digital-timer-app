import {Component} from 'react'
import './index.css'

class DigitalTimer extends Component {
  intervalId = null

  state = {
    isTimerRunning: false,
    timerLimitInMinutes: 25,
    timeElapsedInSeconds: 0,
  }

  componentWillUnmount() {
    clearInterval(this.intervalId)
  }

  clearTimerInterval = () => {
    clearInterval(this.intervalId)
  }

  incrementTimeElapsedInSeconds = () => {
    const {timeElapsedInSeconds, timerLimitInMinutes} = this.state

    const isTimerCompleted = timeElapsedInSeconds === timerLimitInMinutes * 60

    if (isTimerCompleted) {
      this.clearTimerInterval()

      this.setState({
        isTimerRunning: false,
      })
    } else {
      this.setState(prevState => ({
        timeElapsedInSeconds: prevState.timeElapsedInSeconds + 1,
      }))
    }
  }

  onStartOrPauseTimer = () => {
    const {
      isTimerRunning,
      timeElapsedInSeconds,
      timerLimitInMinutes,
    } = this.state

    const isTimerCompleted = timeElapsedInSeconds === timerLimitInMinutes * 60

    if (isTimerCompleted) {
      this.setState({
        timeElapsedInSeconds: 0,
      })
    }

    if (isTimerRunning) {
      this.clearTimerInterval()
    } else {
      this.intervalId = setInterval(this.incrementTimeElapsedInSeconds, 1000)
    }

    this.setState(prevState => ({
      isTimerRunning: !prevState.isTimerRunning,
    }))
  }

  onResetTimer = () => {
    this.clearTimerInterval()

    this.setState({
      isTimerRunning: false,
      timerLimitInMinutes: 25,
      timeElapsedInSeconds: 0,
    })
  }

  onIncrementTimer = () => {
    const {isTimerRunning} = this.state

    if (!isTimerRunning) {
      this.setState(prevState => ({
        timerLimitInMinutes: prevState.timerLimitInMinutes + 1,
      }))
    }
  }

  onDecrementTimer = () => {
    const {isTimerRunning, timerLimitInMinutes} = this.state

    if (!isTimerRunning && timerLimitInMinutes > 1) {
      this.setState(prevState => ({
        timerLimitInMinutes: prevState.timerLimitInMinutes - 1,
      }))
    }
  }

  getElapsedSecondsInTimeFormat = () => {
    const {timerLimitInMinutes, timeElapsedInSeconds} = this.state

    const totalRemainingSeconds =
      timerLimitInMinutes * 60 - timeElapsedInSeconds

    const minutes = Math.floor(totalRemainingSeconds / 60)

    const seconds = Math.floor(totalRemainingSeconds % 60)

    const stringifiedMinutes = minutes > 9 ? minutes : `0${minutes}`

    const stringifiedSeconds = seconds > 9 ? seconds : `0${seconds}`

    return `${stringifiedMinutes}:${stringifiedSeconds}`
  }

  render() {
    const {isTimerRunning, timerLimitInMinutes} = this.state

    const startOrPauseImageUrl = isTimerRunning
      ? 'https://assets.ccbp.in/frontend/react-js/pause-icon-img.png'
      : 'https://assets.ccbp.in/frontend/react-js/play-icon-img.png'

    const startOrPauseAltText = isTimerRunning ? 'pause icon' : 'play icon'

    return (
      <div className="timer-bg-container">
        <h1 className="heading">Digital Timer</h1>

        <div className="timer-container">
          <div className="timer-circle-container">
            <div className="timer-circle">
              <h1 className="timer-text">
                {this.getElapsedSecondsInTimeFormat()}
              </h1>

              <p className="status-text">
                {isTimerRunning ? 'Running' : 'Paused'}
              </p>
            </div>
          </div>

          <div className="controls-container">
            <div className="buttons-container">
              <button
                type="button"
                className="control-button"
                onClick={this.onStartOrPauseTimer}
              >
                <img
                  src={startOrPauseImageUrl}
                  alt={startOrPauseAltText}
                  className="icon"
                />

                <p className="button-text">
                  {isTimerRunning ? 'Pause' : 'Start'}
                </p>
              </button>

              <button
                type="button"
                className="control-button"
                onClick={this.onResetTimer}
              >
                <img
                  src="https://assets.ccbp.in/frontend/react-js/reset-icon-img.png"
                  alt="reset icon"
                  className="icon"
                />

                <p className="button-text">Reset</p>
              </button>
            </div>

            <p className="limit-text">Set Timer limit</p>

            <div className="timer-limit-container">
              <button
                type="button"
                className="limit-btn"
                onClick={this.onDecrementTimer}
                disabled={isTimerRunning}
              >
                -
              </button>

              <p className="limit-value">{timerLimitInMinutes}</p>

              <button
                type="button"
                className="limit-btn"
                onClick={this.onIncrementTimer}
                disabled={isTimerRunning}
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default DigitalTimer
