import { Login } from '../src/screenplay/tasks/login';
import { Logout } from '../src/screenplay/tasks/logout';
import { LoginErrorMessage } from '../src/screenplay/questions/login-error-message';
import { InventoryPageVisible } from '../src/screenplay/questions/inventory-page-visible';
import { LoginPageVisible } from '../src/screenplay/questions/login-page-visible';
import { StandardUser } from '../src/site/swag-labs';
import { expect, test } from './support/screenplay-test';

test.describe('Swag Labs — authentication', () => {
  test('standard user reaches the product inventory', async ({ actor }) => {
    await actor.attemptsTo(
      Login.withCredentials(StandardUser.username, StandardUser.password),
    );

    await expect(actor.asks(InventoryPageVisible.yes())).resolves.toBe(true);
  });

  test('locked out user sees an error and stays on login', async ({ actor }) => {
    await actor.attemptsTo(Login.withCredentials('locked_out_user', StandardUser.password));

    const message = await actor.asks(LoginErrorMessage.displayed());
    expect(message).toContain('locked out');

    await expect(actor.asks(InventoryPageVisible.yes())).resolves.toBe(false);
  });

  test('user can log out and return to the login screen', async ({ actor }) => {
    await actor.attemptsTo(
      Login.withCredentials(StandardUser.username, StandardUser.password),
      Logout.viaMenu(),
    );

    await expect(actor.asks(LoginPageVisible.yes())).resolves.toBe(true);
  });
});
