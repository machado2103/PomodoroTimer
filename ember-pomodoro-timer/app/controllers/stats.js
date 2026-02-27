import Controller from '@ember/controller';
import { tracked } from '@glimmer/tracking';
import { service } from '@ember/service';

export default class StatsController extends Controller {
    @service api;

    @tracked isLoading = true;
    @tracked todayMinutes = 0;
    @tracked weekMinutes = 0;
    @tracked totalMinutes = 0;

    get todayHours () {
        return (this.todayMinutes /60).toFixed(1) + 'h';
    }

    get weekHours () {
        return (this.weekMinutes /60).toFixed(1) + 'h';
    }

    get totalHours() {
        return (this.totalMinutes / 60).toFixed(1) + 'h';
    }

}
