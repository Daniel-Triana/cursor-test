import { Actor } from '../actor';
import type { Task } from '../task';
import { BrowseTheWeb } from '../abilities/browse-the-web';
import { SwagLabs } from '../../site/swag-labs';

export class FillCheckoutInformation implements Task {
  static for(firstName: string, lastName: string, postalCode: string): FillCheckoutInformation {
    return new FillCheckoutInformation(firstName, lastName, postalCode);
  }

  private constructor(
    private readonly firstName: string,
    private readonly lastName: string,
    private readonly postalCode: string,
  ) {}

  async performAs(actor: Actor): Promise<void> {
    const { page } = actor.abilityTo(BrowseTheWeb);
    await page.locator(SwagLabs.checkout.firstName).fill(this.firstName);
    await page.locator(SwagLabs.checkout.lastName).fill(this.lastName);
    await page.locator(SwagLabs.checkout.postalCode).fill(this.postalCode);
    await page.locator(SwagLabs.checkout.continue).click();
  }
}
