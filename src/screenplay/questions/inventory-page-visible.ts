import { Actor } from '../actor';
import type { Question } from '../question';
import { BrowseTheWeb } from '../abilities/browse-the-web';
import { SwagLabs } from '../../site/swag-labs';

export class InventoryPageVisible implements Question<boolean> {
  static yes(): InventoryPageVisible {
    return new InventoryPageVisible();
  }

  async answeredBy(actor: Actor): Promise<boolean> {
    const { page } = actor.abilityTo(BrowseTheWeb);
    return page.locator(SwagLabs.inventory.container).isVisible();
  }
}
