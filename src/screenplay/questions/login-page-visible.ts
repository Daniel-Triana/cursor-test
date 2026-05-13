import { Actor } from '../actor';
import type { Question } from '../question';
import { BrowseTheWeb } from '../abilities/browse-the-web';
import { SwagLabs } from '../../site/swag-labs';

export class LoginPageVisible implements Question<boolean> {
  static yes(): LoginPageVisible {
    return new LoginPageVisible();
  }

  async answeredBy(actor: Actor): Promise<boolean> {
    const { page } = actor.abilityTo(BrowseTheWeb);
    return page.locator(SwagLabs.login.submit).isVisible();
  }
}
