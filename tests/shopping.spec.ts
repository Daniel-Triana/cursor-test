import { AddItemToCart } from '../src/screenplay/tasks/add-item-to-cart';
import { FillCheckoutInformation } from '../src/screenplay/tasks/fill-checkout-information';
import { FinishCheckout } from '../src/screenplay/tasks/finish-checkout';
import { Login } from '../src/screenplay/tasks/login';
import { OpenShoppingCart } from '../src/screenplay/tasks/open-shopping-cart';
import { StartCheckout } from '../src/screenplay/tasks/start-checkout';
import { CartContainsItem } from '../src/screenplay/questions/cart-contains-item';
import { OrderCompleteHeading } from '../src/screenplay/questions/order-complete-heading';
import { ShoppingCartBadgeCount } from '../src/screenplay/questions/shopping-cart-badge-count';
import { StandardUser } from '../src/site/swag-labs';
import { expect, test } from './support/screenplay-test';

const BACKPACK = 'Sauce Labs Backpack';
const BIKE_LIGHT = 'Sauce Labs Bike Light';

test.describe('Swag Labs — shopping and checkout', () => {
  test.beforeEach(async ({ actor }) => {
    await actor.attemptsTo(Login.withCredentials(StandardUser.username, StandardUser.password));
  });

  test('adding items updates the cart badge and cart contents', async ({ actor }) => {
    await actor.attemptsTo(AddItemToCart.named(BACKPACK), AddItemToCart.named(BIKE_LIGHT));

    await expect(actor.asks(ShoppingCartBadgeCount.now())).resolves.toBe(2);

    await actor.attemptsTo(OpenShoppingCart.now());

    await expect(actor.asks(CartContainsItem.named(BACKPACK))).resolves.toBe(true);
    await expect(actor.asks(CartContainsItem.named(BIKE_LIGHT))).resolves.toBe(true);
  });

  test('customer can complete a purchase', async ({ actor }) => {
    await actor.attemptsTo(
      AddItemToCart.named(BACKPACK),
      OpenShoppingCart.now(),
      StartCheckout.fromCart(),
      FillCheckoutInformation.for('Alex', 'Tester', '90210'),
      FinishCheckout.now(),
    );

    const heading = await actor.asks(OrderCompleteHeading.text());
    expect(heading?.trim()).toBe('Thank you for your order!');
  });
});
