import Service from '@ember/service';
import { tracked } from '@glimmer/tracking';
import { service } from '@ember/service';

export default class TimerStateService extends Service {

  @service timerSettings;
  @service api;

  @tracked secondsLeft = null;
  @tracked isRunning = false;
  @tracked isWorkSession = true;
  @tracked cycleCount = 0;

  interval = null;

  constructor() {
    super(...arguments);
    this.secondsLeft = this.timerSettings.workSeconds;
  }

  get formattedTime() {
    const minutes = Math.floor(this.secondsLeft / 60);
    const seconds = this.secondsLeft % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  get sessionLabel() {
    return this.isWorkSession ? 'Work Time' : 'Break';
  }

  get isNotRunning() {
    return !this.isRunning;
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.interval = setInterval(() => {
      this.secondsLeft -= 1;
      if (this.secondsLeft <= 0) {
        this._switchSession();
      }
    }, 1000);
  }

  pause() {
    this.isRunning = false;
    clearInterval(this.interval);
    this.interval = null;
  }

  reset() {
    this.isRunning = false;
    clearInterval(this.interval);
    this.interval = null;
    this.secondsLeft = this.timerSettings.workSeconds;
    this.isWorkSession = true;
    this.cycleCount = 0;
  }

  async _switchSession() {
    clearInterval(this.interval);
    this.interval = null;
    this.isRunning = false;

    if (this.isWorkSession) {
      await this.api.saveSession('work', this.timerSettings.workMinutes);
      this.timerSettings.addHistoryEntry('work');
      this.isWorkSession = false;
      this.secondsLeft = this.timerSettings.breakSeconds;
    } else {
      await this.api.saveSession('break', this.timerSettings.breakMinutes);
      this.timerSettings.addHistoryEntry('break');
      this.isWorkSession = true;
      this.secondsLeft = this.timerSettings.workSeconds;
      this.cycleCount += 1;
    }
  }

  willDestroy() {
    super.willDestroy();
    clearInterval(this.interval);
  }

}