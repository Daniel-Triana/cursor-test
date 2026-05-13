import type { Page } from '@playwright/test';
import type { Ability } from '../ability';

export class BrowseTheWeb implements Ability {
  static using(page: Page): BrowseTheWeb {
    return new BrowseTheWeb(page);
  }

  private constructor(readonly page: Page) {}
}
