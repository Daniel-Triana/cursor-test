import { Actor } from '../actor';
import type { Question } from '../question';
import { BrowseTheWeb } from '../abilities/browse-the-web';
import { SwagLabs } from '../../site/swag-labs';

export class LoginErrorMessage implements Question<string | null> {
  static displayed(): LoginErrorMessage {
    return new LoginErrorMessage();
  }

  async answeredBy(actor: Actor): Promise<string | null> {
    const { page } = actor.abilityTo(BrowseTheWeb);
    const locator = page.locator(SwagLabs.login.error);
    if (!(await locator.isVisible())) {
      return null;
    }
    return locator.textContent();
  }
}
