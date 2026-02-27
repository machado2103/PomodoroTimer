import EmberRouter from '@embroider/router';
import config from 'ember-tuto-pomodoro-timer/config/environment';

export default class Router extends EmberRouter {
  location = config.locationType;
  rootURL = config.rootURL;
}

Router.map(function () {
  this.route('index', {path: '/'});
  this.route('settings');
  this.route('stats');
});
