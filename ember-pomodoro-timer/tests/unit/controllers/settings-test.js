import { module, test } from 'qunit';
import { setupTest } from 'ember-tuto-pomodoro-timer/tests/helpers';

module('Unit | Controller | settings', function (hooks) {
  setupTest(hooks);

  // TODO: Replace this with your real tests.
  test('it exists', function (assert) {
    let controller = this.owner.lookup('controller:settings');
    assert.ok(controller);
  });
});
