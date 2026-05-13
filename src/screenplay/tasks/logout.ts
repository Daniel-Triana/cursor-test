import { Actor } from '../actor';
import type { Task } from '../task';
import { BrowseTheWeb } from '../abilities/browse-the-web';
import { SwagLabs } from '../../site/swag-labs';

export class Logout implements Task {
  static viaMenu(): Logout {
    return new Logout();
  }

  async performAs(actor: Actor): Promise<void> {
    const { page } = actor.abilityTo(BrowseTheWeb);
    await page.locator(SwagLabs.header.menuButton).click();
    await page.locator(SwagLabs.header.logoutLink).click();
  }
}
