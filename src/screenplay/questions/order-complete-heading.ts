import { Actor } from '../actor';
import type { Question } from '../question';
import { BrowseTheWeb } from '../abilities/browse-the-web';
import { SwagLabs } from '../../site/swag-labs';

export class OrderCompleteHeading implements Question<string | null> {
  static text(): OrderCompleteHeading {
    return new OrderCompleteHeading();
  }

  async answeredBy(actor: Actor): Promise<string | null> {
    const { page } = actor.abilityTo(BrowseTheWeb);
    return page.locator(SwagLabs.checkout.completeHeader).textContent();
  }
}
