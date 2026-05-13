import { test as base, expect } from '@playwright/test';
import { Actor } from '../../src/screenplay/actor';
import { BrowseTheWeb } from '../../src/screenplay/abilities/browse-the-web';

type ScreenplayFixtures = {
  actor: Actor;
};

export const test = base.extend<ScreenplayFixtures>({
  actor: async ({ page }, use) => {
    const actor = Actor.named('customer').whoCan(BrowseTheWeb.using(page));
    await use(actor);
  },
});

export { expect };
