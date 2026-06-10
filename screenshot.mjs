import { chromium } from "@playwright/test";

const browser = await chromium.launch({ args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 390, height: 1600 } });

// Sign bug test: [[34,43,43],[43,43,5],[325,6,3]]
await page.goto("http://localhost:3000");
await page.waitForTimeout(1000);
const cells = await page.$$("input[type=text]");
const vals = ["34","43","43","43","43","5","325","6","3"];
for (let i = 0; i < cells.length && i < vals.length; i++) {
  await cells[i].fill(vals[i]);
}
await page.click("button:has-text('計算する')");
await page.waitForTimeout(600);
await page.click("button:has-text('途中式を見る')");
await page.waitForTimeout(300);
await page.screenshot({ path: "/tmp/pitari-fullpage.png", fullPage: true });
console.log("Full page saved");

await browser.close();
