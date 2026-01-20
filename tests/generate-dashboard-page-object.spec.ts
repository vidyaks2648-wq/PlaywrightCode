import { test } from '@playwright/test';
import { PageObjectManager } from '../pageobjects/PageObjectManager';
import * as fs from 'fs';
import * as path from 'path';

test('generate dashboard page object from discovered locators', async ({ page }) => {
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
  
  // Close any popups that might be blocking elements
  try {
    const ftueCloseButton = page.getByText("close").nth(1);
    await ftueCloseButton.waitFor({ state: 'visible', timeout: 3000 });
    await ftueCloseButton.click();
  } catch (e) {
    // FTUE popup not visible, continue
  }
  
  // Wait a bit more for dynamic content to load
  await page.waitForTimeout(2000);
  
  interface LocatorInfo {
    name: string;
    locator: string;
    type: string;
    text?: string;
    attributes?: Record<string, string>;
  }
  
  const locators: LocatorInfo[] = [];
  
  // Find all buttons
  const buttons = await page.locator('button').all();
  for (let i = 0; i < buttons.length; i++) {
    try {
      const button = buttons[i];
      const isVisible = await button.isVisible().catch(() => false);
      if (isVisible) {
        const text = await button.textContent().catch(() => '');
        const ariaLabel = await button.getAttribute('aria-label').catch(() => null);
        const dataTestId = await button.getAttribute('data-testid').catch(() => null);
        const id = await button.getAttribute('id').catch(() => null);
        
        let locatorStr = '';
        let name = '';
        
        if (dataTestId) {
          locatorStr = `page.getByTestId('${dataTestId}')`;
          name = toCamelCase(dataTestId.replace(/-/g, '_')) + 'Button';
        } else if (id) {
          locatorStr = `page.locator('#${id}')`;
          name = toCamelCase(id) + 'Button';
        } else if (text?.trim()) {
          const cleanText = text.trim().replace(/'/g, "\\'");
          locatorStr = `page.getByRole('button', { name: '${cleanText}' })`;
          name = toCamelCase(text.trim().replace(/[^a-zA-Z0-9]/g, '_')) + 'Button';
        } else if (ariaLabel) {
          locatorStr = `page.getByRole('button', { name: '${ariaLabel}' })`;
          name = toCamelCase(ariaLabel.replace(/[^a-zA-Z0-9]/g, '_')) + 'Button';
        }
        
        if (locatorStr && name) {
          locators.push({
            name,
            locator: locatorStr,
            type: 'button',
            text: text?.trim() || undefined,
            attributes: { dataTestId, id, ariaLabel }
          });
        }
      }
    } catch (e) {}
  }
  
  // Find all links
  const links = await page.locator('a').all();
  for (let i = 0; i < links.length; i++) {
    try {
      const link = links[i];
      const isVisible = await link.isVisible().catch(() => false);
      if (isVisible) {
        const text = await link.textContent().catch(() => '');
        const href = await link.getAttribute('href').catch(() => null);
        const dataTestId = await link.getAttribute('data-testid').catch(() => null);
        const id = await link.getAttribute('id').catch(() => null);
        
        let locatorStr = '';
        let name = '';
        
        if (dataTestId) {
          locatorStr = `page.getByTestId('${dataTestId}')`;
          name = toCamelCase(dataTestId.replace(/-/g, '_')) + 'Link';
        } else if (id) {
          locatorStr = `page.locator('#${id}')`;
          name = toCamelCase(id) + 'Link';
        } else if (text?.trim()) {
          const cleanText = text.trim().replace(/'/g, "\\'");
          locatorStr = `page.getByRole('link', { name: '${cleanText}' })`;
          name = toCamelCase(text.trim().replace(/[^a-zA-Z0-9]/g, '_')) + 'Link';
        }
        
        if (locatorStr && name && !locators.find(l => l.name === name)) {
          locators.push({
            name,
            locator: locatorStr,
            type: 'link',
            text: text?.trim() || undefined,
            attributes: { dataTestId, id, href }
          });
        }
      }
    } catch (e) {}
  }
  
  // Find all inputs
  const inputs = await page.locator('input, textarea, select').all();
  for (let i = 0; i < inputs.length; i++) {
    try {
      const input = inputs[i];
      const isVisible = await input.isVisible().catch(() => false);
      if (isVisible) {
        const type = await input.getAttribute('type').catch(() => null);
        const placeholder = await input.getAttribute('placeholder').catch(() => null);
        const nameAttr = await input.getAttribute('name').catch(() => null);
        const id = await input.getAttribute('id').catch(() => null);
        const dataTestId = await input.getAttribute('data-testid').catch(() => null);
        const label = await input.getAttribute('aria-label').catch(() => null);
        
        let locatorStr = '';
        let name = '';
        
        if (dataTestId) {
          locatorStr = `page.getByTestId('${dataTestId}')`;
          name = toCamelCase(dataTestId.replace(/-/g, '_')) + 'Input';
        } else if (id) {
          locatorStr = `page.locator('#${id}')`;
          name = toCamelCase(id) + 'Input';
        } else if (placeholder) {
          const cleanPlaceholder = placeholder.replace(/'/g, "\\'");
          locatorStr = `page.getByPlaceholder('${cleanPlaceholder}')`;
          name = toCamelCase(placeholder.replace(/[^a-zA-Z0-9]/g, '_')) + 'Input';
        } else if (nameAttr) {
          locatorStr = `page.locator('input[name="${nameAttr}"]')`;
          name = toCamelCase(nameAttr) + 'Input';
        } else if (label) {
          locatorStr = `page.getByLabel('${label}')`;
          name = toCamelCase(label.replace(/[^a-zA-Z0-9]/g, '_')) + 'Input';
        }
        
        if (locatorStr && name && !locators.find(l => l.name === name)) {
          locators.push({
            name,
            locator: locatorStr,
            type: 'input',
            attributes: { type, placeholder, name: nameAttr, id, dataTestId, label }
          });
        }
      }
    } catch (e) {}
  }
  
  // Find all elements with data-testid
  const testIds = await page.locator('[data-testid]').all();
  for (let i = 0; i < testIds.length; i++) {
    try {
      const element = testIds[i];
      const testId = await element.getAttribute('data-testid');
      const tagName = await element.evaluate(el => el.tagName.toLowerCase());
      const isVisible = await element.isVisible().catch(() => false);
      
      if (isVisible && testId && !locators.find(l => l.locator.includes(`getByTestId('${testId}')`))) {
        const name = toCamelCase(testId.replace(/-/g, '_')) + capitalize(tagName);
        locators.push({
          name,
          locator: `page.getByTestId('${testId}')`,
          type: tagName,
          attributes: { dataTestId: testId }
        });
      }
    } catch (e) {}
  }
  
  // Generate page object class
  const className = 'DiscoveredDashboardPageObject';
  let classContent = `import { Page, Locator } from '@playwright/test';\n\n`;
  classContent += `/**\n`;
  classContent += ` * Dashboard Page Object Model\n`;
  classContent += ` * Auto-generated from discovered locators on the dashboard page\n`;
  classContent += ` */\n`;
  classContent += `export class ${className} {\n`;
  classContent += `    private page: Page;\n\n`;
  
  // Add private locator properties - organize by type
  const uniqueLocators = new Map<string, LocatorInfo>();
  for (const loc of locators) {
    // Avoid duplicates
    if (!uniqueLocators.has(loc.name)) {
      uniqueLocators.set(loc.name, loc);
    }
  }
  
  // Group locators by type for better organization
  const buttonLocators: [string, LocatorInfo][] = [];
  const linkLocators: [string, LocatorInfo][] = [];
  const inputLocators: [string, LocatorInfo][] = [];
  const otherLocators: [string, LocatorInfo][] = [];
  
  for (const [name, loc] of uniqueLocators) {
    if (loc.type === 'button') {
      buttonLocators.push([name, loc]);
    } else if (loc.type === 'link') {
      linkLocators.push([name, loc]);
    } else if (loc.type === 'input') {
      inputLocators.push([name, loc]);
    } else {
      otherLocators.push([name, loc]);
    }
  }
  
  // Add comments for organization
  if (buttonLocators.length > 0) {
    classContent += `    // Button locators\n`;
    for (const [name] of buttonLocators) {
      classContent += `    private ${name}: Locator;\n`;
    }
    classContent += `\n`;
  }
  
  if (linkLocators.length > 0) {
    classContent += `    // Link locators\n`;
    for (const [name] of linkLocators) {
      classContent += `    private ${name}: Locator;\n`;
    }
    classContent += `\n`;
  }
  
  if (inputLocators.length > 0) {
    classContent += `    // Input field locators\n`;
    for (const [name] of inputLocators) {
      classContent += `    private ${name}: Locator;\n`;
    }
    classContent += `\n`;
  }
  
  if (otherLocators.length > 0) {
    classContent += `    // Other element locators\n`;
    for (const [name] of otherLocators) {
      classContent += `    private ${name}: Locator;\n`;
    }
    classContent += `\n`;
  }
  
  classContent += `    constructor(page: Page) {\n`;
  classContent += `        this.page = page;\n\n`;
  
  // Add constructor assignments
  for (const [name, loc] of uniqueLocators) {
    classContent += `        this.${name} = ${loc.locator};\n`;
  }
  
  classContent += `    }\n\n`;
  
  // Add methods organized by type
  if (buttonLocators.length > 0) {
    classContent += `    // ========== Button Methods ==========\n\n`;
    for (const [name, loc] of buttonLocators) {
      const methodName = name.replace('Button', '');
      const displayName = loc.text || methodName;
      classContent += `    /**\n`;
      classContent += `     * Click the ${displayName} button\n`;
      classContent += `     */\n`;
      classContent += `    async click${capitalize(methodName)}() {\n`;
      classContent += `        await this.${name}.click();\n`;
      classContent += `    }\n\n`;
    }
  }
  
  if (linkLocators.length > 0) {
    classContent += `    // ========== Link Methods ==========\n\n`;
    for (const [name, loc] of linkLocators) {
      const methodName = name.replace('Link', '');
      const displayName = loc.text || methodName;
      classContent += `    /**\n`;
      classContent += `     * Click the ${displayName} link\n`;
      classContent += `     */\n`;
      classContent += `    async click${capitalize(methodName)}() {\n`;
      classContent += `        await this.${name}.click();\n`;
      classContent += `    }\n\n`;
    }
  }
  
  if (inputLocators.length > 0) {
    classContent += `    // ========== Input Field Methods ==========\n\n`;
    for (const [name, loc] of inputLocators) {
      const methodName = name.replace('Input', '');
      const displayName = loc.attributes?.placeholder || methodName;
      classContent += `    /**\n`;
      classContent += `     * Fill the ${displayName} input field\n`;
      classContent += `     * @param value - The value to enter\n`;
      classContent += `     */\n`;
      classContent += `    async fill${capitalize(methodName)}(value: string) {\n`;
      classContent += `        await this.${name}.fill(value);\n`;
      classContent += `    }\n\n`;
      classContent += `    /**\n`;
      classContent += `     * Get the value from ${displayName} input field\n`;
      classContent += `     */\n`;
      classContent += `    async get${capitalize(methodName)}Value(): Promise<string> {\n`;
      classContent += `        return await this.${name}.inputValue();\n`;
      classContent += `    }\n\n`;
    }
  }
  
  if (otherLocators.length > 0) {
    classContent += `    // ========== Other Element Methods ==========\n\n`;
    for (const [name, loc] of otherLocators) {
      classContent += `    /**\n`;
      classContent += `     * Get text content from ${name}\n`;
      classContent += `     */\n`;
      classContent += `    async get${capitalize(name)}Text(): Promise<string | null> {\n`;
      classContent += `        return await this.${name}.textContent();\n`;
      classContent += `    }\n\n`;
    }
  }
  
  classContent += `}\n`;
  
  // Write to file
  const filePath = path.join(__dirname, '../pageobjects/DiscoveredDashboardPageObject.ts');
  fs.writeFileSync(filePath, classContent);
  
  console.log(`\n✅ Successfully generated page object class!`);
  console.log(`📁 File: ${filePath}`);
  console.log(`📊 Total locators discovered: ${uniqueLocators.size}`);
  console.log(`   - Buttons: ${buttonLocators.length}`);
  console.log(`   - Links: ${linkLocators.length}`);
  console.log(`   - Inputs: ${inputLocators.length}`);
  console.log(`   - Other elements: ${otherLocators.length}`);
  console.log(`\n📝 Locators included:`);
  for (const [name, loc] of uniqueLocators) {
    const type = loc.type === 'button' ? '🔘' : loc.type === 'link' ? '🔗' : loc.type === 'input' ? '📝' : '📌';
    console.log(`   ${type} ${name}`);
  }
  
  // Take screenshot for reference
  await page.screenshot({ path: 'test-results/dashboard-discovered-locators.png', fullPage: true });
  console.log(`\n📸 Screenshot saved: test-results/dashboard-discovered-locators.png`);
  console.log(`\n✨ Page object class generation complete!`);
});

// Helper functions
function toCamelCase(str: string): string {
  return str
    .replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) => {
      return index === 0 ? word.toLowerCase() : word.toUpperCase();
    })
    .replace(/\s+/g, '')
    .replace(/[^a-zA-Z0-9]/g, '');
}

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
