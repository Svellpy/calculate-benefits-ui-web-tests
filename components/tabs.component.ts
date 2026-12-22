import { Page, Locator } from '@playwright/test';

export class TabsComponent {
    constructor(private readonly page: Page) { }

    get depositTab(): Locator {
        return this.page.locator('[data-test-id="TabsHeader-deposit"]');
    }

    get accountTab(): Locator {
        return this.page.locator('[data-test-id="TabsHeader-savings"]');
    }

    get creditTab(): Locator {
        return this.page.locator('[data-test-id="TabsHeader-pil"]');
    }

    get mortgageTab(): Locator {
        return this.page.locator('[data-test-id="TabsHeader-mrt"]');
    }

    get benefitTitle(): Locator {
        return this.page.getByRole('heading', { name: 'Рассчитайте выгоду' });
    }
}