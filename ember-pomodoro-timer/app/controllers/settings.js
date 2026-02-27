import Controller from '@ember/controller';
import { action } from '@ember/object';
import { service } from '@ember/service';

export default class SettingsController extends Controller {
  @service timerSettings;

  @action
  updateWork(event) {
    this.timerSettings.workMinutes = Number(event.target.value);
  }

  @action
  updateBreak(event) {
    this.timerSettings.breakMinutes = Number(event.target.value);
  }

  @action
  save() {
    this.timerSettings.saveSettings(
      this.timerSettings.workMinutes,
      this.timerSettings.breakMinutes
    );
    alert(`Saved! Focus: ${this.timerSettings.workMinutes}min | Break: ${this.timerSettings.breakMinutes}min`);
  }
}