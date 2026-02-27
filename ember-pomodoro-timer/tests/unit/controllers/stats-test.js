import { module, test } from 'qunit';
import { setupTest } from 'ember-tuto-pomodoro-timer/tests/helpers';

module('Unit | Controller | stats', function (hooks) {
  setupTest(hooks);

  // TODO: Replace this with your real tests.
  test('it exists', function (assert) {
    let controller = this.owner.lookup('controller:stats');
    assert.ok(controller);
  });
});
