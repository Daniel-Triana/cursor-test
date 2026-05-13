import { Actor } from '../actor';
import type { Task } from '../task';
import { BrowseTheWeb } from '../abilities/browse-the-web';
import { SwagLabs } from '../../site/swag-labs';

export class Login implements Task {
  static withCredentials(username: string, password: string): Login {
    return new Login(username, password);
  }

  private constructor(
    private readonly username: string,
    private readonly password: string,
  ) {}

  async performAs(actor: Actor): Promise<void> {
    const { page } = actor.abilityTo(BrowseTheWeb);
    await page.goto('/');
    await page.locator(SwagLabs.login.username).fill(this.username);
    await page.locator(SwagLabs.login.password).fill(this.password);
    await page.locator(SwagLabs.login.submit).click();
  }
}
