import { module, test } from 'qunit';
import { setupTest } from 'ember-tuto-pomodoro-timer/tests/helpers';

module('Unit | Service | timer-state', function (hooks) {
  setupTest(hooks);

  // TODO: Replace this with your real tests.
  test('it exists', function (assert) {
    let service = this.owner.lookup('service:timer-state');
    assert.ok(service);
  });
});
