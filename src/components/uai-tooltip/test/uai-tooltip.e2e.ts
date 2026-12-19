import { E2EPage, newE2EPage } from '@stencil/core/testing';

// The accessible name and description of every button, as the browser exposes them to assistive technologies.
const buttons = async (page: E2EPage) => {
  const cdp = await page.createCDPSession();
  const { nodes } = (await cdp.send('Accessibility.getFullAXTree')) as {
    nodes: { role?: { value: string }; name?: { value: string }; description?: { value: string }; ignored?: boolean }[];
  };
  await cdp.detach();
  return nodes
    .filter((node) => !node.ignored && node.role?.value === 'button')
    .map((node) => ({ name: node.name?.value ?? '', description: node.description?.value ?? '' }));
};

const runAxe = async (page: E2EPage) => {
  await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
  return page.evaluate(async () => {
    const result = await (window as any).axe.run(document, {
      runOnly: { type: 'rule', values: ['aria-valid-attr-value', 'aria-allowed-attr', 'duplicate-id-aria'] },
    });
    return result.violations.map(
      (violation) => `${violation.id}: ${violation.nodes.map((node) => node.target.join(' ')).join(', ')}`,
    );
  });
};

describe('uai-tooltip e2e', () => {
  it('describes the focusable element in the slot with the tooltip text', async () => {
    const page = await newE2EPage({
      html: `<uai-tooltip tooltip-text="Copia o link"><button aria-describedby="extra">Copiar</button></uai-tooltip>
        <span id="extra">Atalho C</span>`,
    });
    expect(await buttons(page)).toEqual([{ name: 'Copiar', description: 'Atalho C Copia o link' }]);
    expect(await runAxe(page)).toEqual([]);

    const tooltip = await page.find('uai-tooltip');
    tooltip.setProperty('tooltipText', 'Copia o endereço');
    await page.waitForChanges();
    expect(await buttons(page)).toEqual([{ name: 'Copiar', description: 'Atalho C Copia o endereço' }]);

    tooltip.setProperty('disabled', true);
    await page.waitForChanges();
    expect(await buttons(page)).toEqual([{ name: 'Copiar', description: 'Atalho C' }]);
  });

  it('describes a focusable element put in the slot later', async () => {
    const page = await newE2EPage({ html: '<uai-tooltip tooltip-text="Dica"><span>texto</span></uai-tooltip>' });
    await page.evaluate(() => {
      const button = document.createElement('button');
      button.textContent = 'Novo';
      document.querySelector('uai-tooltip').appendChild(button);
    });
    await page.waitForChanges();
    expect(await buttons(page)).toEqual([{ name: 'Novo', description: 'Dica' }]);
  });

  it('keeps only the trigger described when the focus moves to another element in the slot', async () => {
    const page = await newE2EPage({
      html: `<button id="before">antes</button>
        <uai-tooltip tooltip-text="Dica"><div><button>Primeiro</button><button>Segundo</button></div></uai-tooltip>`,
    });
    await page.focus('#before');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.waitForChanges();
    expect(await page.evaluate(() => document.activeElement?.textContent)).toBe('Segundo');
    expect(await buttons(page)).toEqual([
      { name: 'antes', description: '' },
      { name: 'Primeiro', description: 'Dica' },
      { name: 'Segundo', description: '' },
    ]);
  });

  it('describes the inner button of a component in the slot once it gets the focus', async () => {
    const page = await newE2EPage({
      html: `<button id="before">antes</button>
        <uai-tooltip tooltip-text="Negrito (Ctrl+B)"><uai-button variant="text">B</uai-button></uai-tooltip>`,
    });
    await page.focus('#before');
    await page.keyboard.press('Tab');
    await page.waitForChanges();
    expect(await buttons(page)).toContainEqual({ name: 'B', description: 'Negrito (Ctrl+B)' });
  });
});
