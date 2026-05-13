import { Actor } from '../actor';
import type { Question } from '../question';
import { BrowseTheWeb } from '../abilities/browse-the-web';
import { SwagLabs } from '../../site/swag-labs';

export class ShoppingCartBadgeCount implements Question<number> {
  static now(): ShoppingCartBadgeCount {
    return new ShoppingCartBadgeCount();
  }

  async answeredBy(actor: Actor): Promise<number> {
    const { page } = actor.abilityTo(BrowseTheWeb);
    const badge = page.locator(SwagLabs.header.cartBadge);
    if (!(await badge.isVisible())) {
      return 0;
    }
    const text = (await badge.textContent())?.trim() ?? '';
    const n = Number.parseInt(text, 10);
    return Number.isNaN(n) ? 0 : n;
  }
}
