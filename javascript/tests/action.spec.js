import { test } from '@playwright/test';

test('Drag and Drop using mouse', async ({ page }) => {
  await page.goto('https://jqueryui.com/droppable/');
  const frame = page.frameLocator('.demo-frame');
  const sourceItems = frame.locator('#draggable');
  const targetItems = frame.locator('#droppable');

  await sourceItems.dragTo(targetItems);
});