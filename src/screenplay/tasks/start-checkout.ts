import { Actor } from '../actor';
import type { Task } from '../task';
import { BrowseTheWeb } from '../abilities/browse-the-web';
import { SwagLabs } from '../../site/swag-labs';

export class StartCheckout implements Task {
  static fromCart(): StartCheckout {
    return new StartCheckout();
  }

  async performAs(actor: Actor): Promise<void> {
    const { page } = actor.abilityTo(BrowseTheWeb);
    await page.locator(SwagLabs.cart.checkout).click();
  }
}
