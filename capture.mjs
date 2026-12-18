import puppeteer from 'puppeteer-core';
import { execSync } from 'node:child_process';
const exe = execSync("which google-chrome || which google-chrome-stable || which chromium || which chromium-browser").toString().trim();
const browser = await puppeteer.launch({ executablePath: exe, headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 800 });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const shot = async name => { await page.screenshot({ path: 'screenshots/' + name, type: 'jpeg', quality: 88 }); console.log(name); };
await page.goto('file://' + process.cwd() + '/index.html', { waitUntil: 'load' });
await sleep(700);
await shot('01-title.jpg');
const ended = () => page.$eval('#end', el => !el.classList.contains('hidden'));
const endTitle = () => page.$eval('#endTitle', el => el.textContent);
async function playMatch(pickMax) {
  for (let round = 0; round < 60; round++) {
    if (await ended()) return await endTitle();
    const cards = await page.$$('#hand .card');
    if (!cards.length) { await sleep(300); continue; }
    const values = await page.$$eval('#hand .card', els => els.map(el => parseInt(el.textContent, 10)));
    let idx = 0;
    values.forEach((v, i) => { if (pickMax ? v > values[idx] : v < values[idx]) idx = i; });
    await cards[idx].click();
    await sleep(1400);
  }
  return await endTitle();
}
await page.click('#title button');
await sleep(600);
await shot('02-table.jpg');
let title = await playMatch(true);
for (let attempt = 0; !/Win/.test(title) && attempt < 30; attempt++) {
  await page.click('#end button');
  await sleep(500);
  title = await playMatch(true);
}
if (!/Win/.test(title)) throw new Error('no win screen: ' + title);
await sleep(500);
await shot('03-win.jpg');
await page.click('#end button');
await sleep(500);
title = await playMatch(false);
for (let attempt = 0; !/Lose/.test(title) && attempt < 30; attempt++) {
  await page.click('#end button');
  await sleep(500);
  title = await playMatch(false);
}
if (!/Lose/.test(title)) throw new Error('no lose screen: ' + title);
await sleep(500);
await shot('04-lose.jpg');
await browser.close();
