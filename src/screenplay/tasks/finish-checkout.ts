import { Actor } from '../actor';
import type { Task } from '../task';
import { BrowseTheWeb } from '../abilities/browse-the-web';
import { SwagLabs } from '../../site/swag-labs';

export class FinishCheckout implements Task {
  static now(): FinishCheckout {
    return new FinishCheckout();
  }

  async performAs(actor: Actor): Promise<void> {
    const { page } = actor.abilityTo(BrowseTheWeb);
    await page.locator(SwagLabs.checkout.finish).click();
  }
}
