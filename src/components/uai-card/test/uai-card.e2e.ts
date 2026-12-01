import { newE2EPage } from '@stencil/core/testing';

describe('uai-card e2e', () => {
  it('Scenario: Superfície estática usa tokens e o foco vai direto para a ação interna', async () => {
    const page = await newE2EPage({
      html: `
        <meta charset="utf-8" />
        <uai-theme-provider theme="light">
          <uai-card heading="Receita estimada">
            <button id="action-btn" slot="actions" type="button">Opções</button>
            <span>R$ 184.420</span>
          </uai-card>
        </uai-theme-provider>
      `,
    });

    await page.keyboard.press('Tab');
    const focusedId = await page.evaluate(() => document.activeElement && document.activeElement.id);
    expect(focusedId).toBe('action-btn');

    const matchesTokens = await page.evaluate(() => {
      const surface = document.querySelector('uai-card').shadowRoot.querySelector('.card');
      const tokens = getComputedStyle(document.querySelector('uai-theme-provider'));
      const probe = document.createElement('div');
      probe.style.backgroundColor = tokens.getPropertyValue('--uai-surface-paper').trim();
      probe.style.borderColor = tokens.getPropertyValue('--uai-border-default').trim();
      document.body.appendChild(probe);
      const expected = getComputedStyle(probe);
      const styles = getComputedStyle(surface);
      const result = {
        background: styles.backgroundColor === expected.backgroundColor,
        border: styles.borderTopColor === expected.borderColor.split(' ')[0] || styles.borderTopColor === expected.borderTopColor,
        cursor: styles.cursor,
      };
      probe.remove();
      return result;
    });
    expect(matchesTokens).toEqual({ background: true, border: true, cursor: 'auto' });
  });

  it('Scenario: Card passivo não tem sombra nem sobe no hover', async () => {
    const page = await newE2EPage({
      html: `<uai-theme-provider theme="light"><uai-card heading="Passivo">Corpo</uai-card></uai-theme-provider>`,
    });
    await page.hover('uai-card');
    const styles = await page.evaluate(() => {
      const surface = document.querySelector('uai-card').shadowRoot.querySelector('.card');
      const computed = getComputedStyle(surface);
      return { shadow: computed.boxShadow, transform: computed.transform };
    });
    expect(styles).toEqual({ shadow: 'none', transform: 'none' });
  });

  it('Scenario: Card clicável sobe spacing/2xs, usa elevation-2 e emite uaiClick só fora das ações', async () => {
    const page = await newE2EPage({
      html: `
        <uai-theme-provider theme="light">
          <uai-card heading="Clicável" clickable>
            <button id="action-btn" slot="actions" type="button">Opções</button>
            <span id="body">Corpo</span>
          </uai-card>
        </uai-theme-provider>
      `,
    });
    const clicks = await page.spyOnEvent('uaiClick');

    await page.addStyleTag({ content: 'uai-card::part(card) { transition: none !important; }' });
    await page.hover('#body');
    const hover = await page.evaluate(() => {
      const surface = document.querySelector('uai-card').shadowRoot.querySelector('.card');
      const provider = document.querySelector('uai-theme-provider');
      const probe = document.createElement('div');
      probe.style.boxShadow = 'var(--uai-elevation-2)';
      probe.style.transform = 'translateY(calc(-1 * var(--uai-spacing-2xs)))';
      provider.appendChild(probe);
      const expected = getComputedStyle(probe);
      const result = { shadow: getComputedStyle(surface).boxShadow === expected.boxShadow, transform: getComputedStyle(surface).transform === expected.transform };
      probe.remove();
      return result;
    });
    expect(hover).toEqual({ shadow: true, transform: true });

    await page.click('#body');
    expect(clicks).toHaveReceivedEventTimes(1);

    await page.click('#action-btn');
    expect(clicks).toHaveReceivedEventTimes(1);

    await page.focus('uai-card');
    await page.keyboard.press('Enter');
    await page.keyboard.press('Space');
    expect(clicks).toHaveReceivedEventTimes(3);
  });

  it('Scenario: Card clicável não se desloca com movimento reduzido', async () => {
    const page = await newE2EPage({
      html: `<uai-theme-provider theme="light"><uai-card heading="Clicável" clickable>Corpo</uai-card></uai-theme-provider>`,
    });
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await page.hover('uai-card');
    const transform = await page.evaluate(
      () => getComputedStyle(document.querySelector('uai-card').shadowRoot.querySelector('.card')).transform,
    );
    expect(transform).toBe('none');
  });
});

