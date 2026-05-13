import { Actor } from '../actor';
import type { Task } from '../task';
import { BrowseTheWeb } from '../abilities/browse-the-web';
import { SwagLabs } from '../../site/swag-labs';

export class OpenShoppingCart implements Task {
  static now(): OpenShoppingCart {
    return new OpenShoppingCart();
  }

  async performAs(actor: Actor): Promise<void> {
    const { page } = actor.abilityTo(BrowseTheWeb);
    await page.locator(SwagLabs.header.cartLink).click();
  }
}
