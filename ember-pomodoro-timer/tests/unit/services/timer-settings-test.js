import { module, test } from 'qunit';
import { setupTest } from 'ember-tuto-pomodoro-timer/tests/helpers';

module('Unit | Service | timer-settings', function (hooks) {
  setupTest(hooks);

  // TODO: Replace this with your real tests.
  test('it exists', function (assert) {
    let service = this.owner.lookup('service:timer-settings');
    assert.ok(service);
  });
});
