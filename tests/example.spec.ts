import { test, expect } from '@playwright/test';
import { PageObjectManager } from '../pageobjects/PageObjectManager';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test('inspect example.com page', async ({ page }) => {
  // Navigate to example.com
  await page.goto('https://example.com', { waitUntil: 'networkidle' });

  // Inspect page title
  const title = await page.title();
  console.log('Page Title:', title);
  await expect(page).toHaveTitle(/Example Domain/);

  // Inspect page URL
  const url = page.url();
  console.log('Page URL:', url);
  expect(url).toContain('example.com');

  // Inspect main heading
  const heading = page.getByRole('heading', { name: /Example Domain/i });
  await expect(heading).toBeVisible();
  const headingText = await heading.textContent();
  console.log('Main Heading:', headingText);

  // Inspect paragraph content
  const paragraph = page.locator('p').first();
  await expect(paragraph).toBeVisible();
  const paragraphText = await paragraph.textContent();
  console.log('First Paragraph:', paragraphText);

  // Inspect links on the page
  const links = await page.locator('a').all();
  console.log(`Found ${links.length} link(s) on the page`);
  for (let i = 0; i < links.length; i++) {
    const linkText = await links[i].textContent();
    const linkHref = await links[i].getAttribute('href');
    console.log(`Link ${i + 1}: "${linkText}" -> ${linkHref}`);
  }

  // Take a screenshot for visual inspection
  await page.screenshot({ path: 'test-results/example-com-inspection.png', fullPage: true });
  console.log('Screenshot saved to test-results/example-com-inspection.png');

  // Get page metadata
  const viewportSize = page.viewportSize();
  console.log('Viewport Size:', viewportSize);

  // Pause to allow manual inspection (optional)
  // await page.pause();
});

test('find locators on dashboard page', async ({ page }) => {
  // Navigate to login page
  await page.goto('https://ptweb.lysto.io/', { waitUntil: 'networkidle' });
  
  // Login using test credentials
  const pageObjectManager = new PageObjectManager(page);
  const loginPage = pageObjectManager.getLoginPage();
  await loginPage.clickGameDevLink();
  await loginPage.useTestLogin("kiran@emerson.com");
  
  // Wait for dashboard to load
  await page.waitForURL('**/dashboard**', { timeout: 10000 });
  await page.waitForLoadState('networkidle');
  
  // Wait a bit more for dynamic content
  await page.waitForTimeout(2000);
  
  console.log('\n=== DASHBOARD PAGE LOCATORS ===\n');
  console.log('Page Title:', await page.title());
  console.log('Page URL:', page.url());
  console.log('\n--- BUTTONS ---');
  
  // Find all buttons
  const buttons = await page.locator('button').all();
  console.log(`Found ${buttons.length} button(s):`);
  for (let i = 0; i < buttons.length; i++) {
    try {
      const button = buttons[i];
      const isVisible = await button.isVisible().catch(() => false);
      if (isVisible) {
        const text = await button.textContent().catch(() => '');
        const ariaLabel = await button.getAttribute('aria-label').catch(() => null);
        const dataTestId = await button.getAttribute('data-testid').catch(() => null);
        const id = await button.getAttribute('id').catch(() => null);
        const className = await button.getAttribute('class').catch(() => null);
        
        console.log(`\nButton ${i + 1}:`);
        if (text?.trim()) console.log(`  Text: "${text.trim()}"`);
        if (ariaLabel) console.log(`  aria-label: "${ariaLabel}"`);
        if (dataTestId) console.log(`  data-testid: "${dataTestId}"`);
        if (id) console.log(`  id: "${id}"`);
        if (className) console.log(`  class: "${className.substring(0, 50)}..."`);
        
        // Suggest locator strategies
        const suggestions: string[] = [];
        if (text?.trim()) suggestions.push(`page.getByRole('button', { name: '${text.trim()}' })`);
        if (dataTestId) suggestions.push(`page.getByTestId('${dataTestId}')`);
        if (id) suggestions.push(`page.locator('#${id}')`);
        if (ariaLabel) suggestions.push(`page.getByRole('button', { name: '${ariaLabel}' })`);
        if (suggestions.length > 0) {
          console.log(`  Suggested locators:`);
          suggestions.forEach(s => console.log(`    ${s}`));
        }
      }
    } catch (e) {
      // Skip if element is not accessible
    }
  }
  
  console.log('\n--- LINKS ---');
  const links = await page.locator('a').all();
  console.log(`Found ${links.length} link(s):`);
  for (let i = 0; i < links.length; i++) {
    try {
      const link = links[i];
      const isVisible = await link.isVisible().catch(() => false);
      if (isVisible) {
        const text = await link.textContent().catch(() => '');
        const href = await link.getAttribute('href').catch(() => null);
        const dataTestId = await link.getAttribute('data-testid').catch(() => null);
        
        console.log(`\nLink ${i + 1}:`);
        if (text?.trim()) console.log(`  Text: "${text.trim()}"`);
        if (href) console.log(`  href: "${href}"`);
        if (dataTestId) console.log(`  data-testid: "${dataTestId}"`);
        
        const suggestions: string[] = [];
        if (text?.trim()) suggestions.push(`page.getByRole('link', { name: '${text.trim()}' })`);
        if (dataTestId) suggestions.push(`page.getByTestId('${dataTestId}')`);
        if (href) suggestions.push(`page.getByRole('link', { href: '${href}' })`);
        if (suggestions.length > 0) {
          console.log(`  Suggested locators:`);
          suggestions.forEach(s => console.log(`    ${s}`));
        }
      }
    } catch (e) {}
  }
  
  console.log('\n--- INPUT FIELDS ---');
  const inputs = await page.locator('input, textarea, select').all();
  console.log(`Found ${inputs.length} input field(s):`);
  for (let i = 0; i < inputs.length; i++) {
    try {
      const input = inputs[i];
      const isVisible = await input.isVisible().catch(() => false);
      if (isVisible) {
        const type = await input.getAttribute('type').catch(() => null);
        const placeholder = await input.getAttribute('placeholder').catch(() => null);
        const name = await input.getAttribute('name').catch(() => null);
        const id = await input.getAttribute('id').catch(() => null);
        const dataTestId = await input.getAttribute('data-testid').catch(() => null);
        const label = await input.getAttribute('aria-label').catch(() => null);
        
        console.log(`\nInput ${i + 1}:`);
        if (type) console.log(`  type: "${type}"`);
        if (placeholder) console.log(`  placeholder: "${placeholder}"`);
        if (name) console.log(`  name: "${name}"`);
        if (id) console.log(`  id: "${id}"`);
        if (dataTestId) console.log(`  data-testid: "${dataTestId}"`);
        if (label) console.log(`  aria-label: "${label}"`);
        
        const suggestions: string[] = [];
        if (placeholder) suggestions.push(`page.locator('input[placeholder="${placeholder}"]')`);
        if (name) suggestions.push(`page.locator('input[name="${name}"]')`);
        if (id) suggestions.push(`page.locator('#${id}')`);
        if (dataTestId) suggestions.push(`page.getByTestId('${dataTestId}')`);
        if (label) suggestions.push(`page.getByLabel('${label}')`);
        if (suggestions.length > 0) {
          console.log(`  Suggested locators:`);
          suggestions.forEach(s => console.log(`    ${s}`));
        }
      }
    } catch (e) {}
  }
  
  console.log('\n--- HEADINGS ---');
  const headings = await page.locator('h1, h2, h3, h4, h5, h6').all();
  console.log(`Found ${headings.length} heading(s):`);
  for (let i = 0; i < headings.length; i++) {
    try {
      const heading = headings[i];
      const isVisible = await heading.isVisible().catch(() => false);
      if (isVisible) {
        const text = await heading.textContent().catch(() => '');
        const tagName = await heading.evaluate(el => el.tagName.toLowerCase());
        console.log(`\n${tagName.toUpperCase()} ${i + 1}: "${text?.trim()}"`);
        console.log(`  Suggested: page.getByRole('heading', { name: '${text?.trim()}' })`);
      }
    } catch (e) {}
  }
  
  console.log('\n--- ELEMENTS WITH DATA-TESTID ---');
  const testIds = await page.locator('[data-testid]').all();
  console.log(`Found ${testIds.length} element(s) with data-testid:`);
  for (let i = 0; i < testIds.length; i++) {
    try {
      const element = testIds[i];
      const testId = await element.getAttribute('data-testid');
      const tagName = await element.evaluate(el => el.tagName.toLowerCase());
      const text = await element.textContent().catch(() => '');
      console.log(`  ${tagName}[data-testid="${testId}"] - "${text?.substring(0, 50)}"`);
      console.log(`    → page.getByTestId('${testId}')`);
    } catch (e) {}
  }
  
  console.log('\n--- ELEMENTS WITH ID ---');
  const ids = await page.locator('[id]').all();
  const uniqueIds = new Set();
  for (let i = 0; i < ids.length; i++) {
    try {
      const element = ids[i];
      const id = await element.getAttribute('id');
      if (id && !uniqueIds.has(id)) {
        uniqueIds.add(id);
        const tagName = await element.evaluate(el => el.tagName.toLowerCase());
        console.log(`  ${tagName}#${id}`);
        console.log(`    → page.locator('#${id}')`);
      }
    } catch (e) {}
  }
  
  // Take a screenshot
  await page.screenshot({ path: 'test-results/dashboard-locators.png', fullPage: true });
  console.log('\nScreenshot saved to test-results/dashboard-locators.png');
  console.log('\n=== LOCATOR INSPECTION COMPLETE ===');
});
