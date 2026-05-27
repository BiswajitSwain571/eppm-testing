import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { FormulasPage } from '../../Pages/MasterData/formulas.page';

export const test = sideNavTest.extend<{ formulasPage: FormulasPage }>({
  formulasPage: async ({ page }, use) => {
    await use(new FormulasPage(page));
  },
});

export { expect };
