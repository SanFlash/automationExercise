import { test, expect } from '../../fixtures/base.fixture.js';

// A deterministic, read-only checkout-free showcase journey.
// The browser recording is published to docs/media/automation-demo.webm by
// the manual "Publish README automation video" workflow.
test('SHOWCASE-001 browse products, add an item to cart, and remove it', async ({
  productsPage,
  cartPage,
  page,
}) => {
  await test.step('Open the product catalogue', async () => {
    await productsPage.open();
    await expect(productsPage.heading).toBeVisible();
    await expect(productsPage.productCards.first()).toBeVisible();
  });

  const firstProduct = productsPage.productCards.first();
  const productName = (await firstProduct.locator('.productinfo p').innerText()).trim();

  await test.step('Add the first product to the cart', async () => {
    await firstProduct.locator('.add-to-cart').first().click();
    const confirmation = page.locator('.modal-content');
    await expect(confirmation).toBeVisible();
    await expect(confirmation).toContainText(/added/i);
  });

  await test.step('Verify the product appears in the cart', async () => {
    await cartPage.open();
    await expect(cartPage.table).toBeVisible();
    await expect(cartPage.rows.filter({ hasText: productName })).toHaveCount(1);
  });

  await test.step('Remove the product and verify the empty cart', async () => {
    await cartPage.removeProductAt(await cartPage.rows.count() - 1);
    await expect(cartPage.rows).toHaveCount(0);
  });
});
