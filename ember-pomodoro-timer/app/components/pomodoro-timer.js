import Component from '@glimmer/component';
import { service } from '@ember/service';
import { action } from '@ember/object';

export default class PomodoroTimerComponent extends Component {

  @service timerState;
  @service timerSettings;  // ← adiciona este

  @action
  start() { this.timerState.start(); }

  @action
  pause() { this.timerState.pause(); }

  @action
  reset() { this.timerState.reset(); }

}