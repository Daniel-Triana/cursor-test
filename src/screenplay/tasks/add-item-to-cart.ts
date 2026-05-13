import { Actor } from '../actor';
import type { Task } from '../task';
import { BrowseTheWeb } from '../abilities/browse-the-web';
import { SwagLabs } from '../../site/swag-labs';

export class AddItemToCart implements Task {
  static named(itemName: string): AddItemToCart {
    return new AddItemToCart(itemName);
  }

  private constructor(private readonly itemName: string) {}

  async performAs(actor: Actor): Promise<void> {
    const { page } = actor.abilityTo(BrowseTheWeb);
    await page.locator(SwagLabs.inventory.addToCartForItem(this.itemName)).click();
  }
}
