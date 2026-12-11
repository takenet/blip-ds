import { newE2EPage } from '@stencil/core/testing';

describe('uai-action-bar e2e', () => {
  it('floats while content remains below and docks when scrolled to the bottom of the scroll container', async () => {
    const page = await newE2EPage();
    await page.setContent(`
      <div id="scroller" style="height: 240px; overflow-y: auto; border: 1px solid #ccc;">
        <div style="height: 800px;">Conteúdo longo</div>
        <uai-action-bar scroll-container="#scroller"></uai-action-bar>
      </div>
    `);
    await page.waitForChanges();

    expect(await page.find('uai-action-bar >>> .action-bar--floating')).not.toBeNull();
    expect(await page.find('uai-action-bar >>> .action-bar--docked')).toBeNull();

    await page.evaluate(() => {
      const scroller = document.getElementById('scroller');
      scroller.scrollTop = scroller.scrollHeight;
      scroller.dispatchEvent(new Event('scroll'));
    });
    await page.waitForChanges();

    expect(await page.find('uai-action-bar >>> .action-bar--docked')).not.toBeNull();
    expect(await page.find('uai-action-bar >>> .action-bar--floating')).toBeNull();
  });
});
