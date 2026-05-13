import { Actor } from '../actor';
import type { Question } from '../question';
import { BrowseTheWeb } from '../abilities/browse-the-web';
import { SwagLabs } from '../../site/swag-labs';

export class CartContainsItem implements Question<boolean> {
  static named(itemName: string): CartContainsItem {
    return new CartContainsItem(itemName);
  }

  private constructor(private readonly itemName: string) {}

  async answeredBy(actor: Actor): Promise<boolean> {
    const { page } = actor.abilityTo(BrowseTheWeb);
    return page.locator(SwagLabs.cart.item(this.itemName)).isVisible();
  }
}
