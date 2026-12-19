import { E2EPage, newE2EPage } from '@stencil/core/testing';

// Moving an element in the DOM (a reordered list, uai-grid sortable, a portal) disconnects and reconnects it. Every
// component built on UaiOverlay must still open and close afterwards.
const OPTIONS = `[{"value":"1","label":"Um"},{"value":"2","label":"Dois"}]`;

const CASES: { tag: string; html: string; trigger: string }[] = [
  {
    tag: 'uai-select',
    html: `<uai-select label="Número">
      <uai-select-option value="1">Um</uai-select-option>
      <uai-select-option value="2">Dois</uai-select-option>
    </uai-select>`,
    trigger: 'button',
  },
  {
    tag: 'uai-select-chips',
    html: `<uai-select-chips label="Números" options='${OPTIONS}'></uai-select-chips>`,
    trigger: '.select__control',
  },
  {
    tag: 'uai-autocomplete',
    html: `<uai-autocomplete label="Número" options='${OPTIONS}'></uai-autocomplete>`,
    trigger: '.input__control',
  },
  { tag: 'uai-input-phone', html: `<uai-input-phone label="Telefone"></uai-input-phone>`, trigger: '.prefix' },
  { tag: 'uai-input-date', html: `<uai-input-date label="Data"></uai-input-date>`, trigger: 'input' },
  { tag: 'uai-input-time', html: `<uai-input-time label="Horário"></uai-input-time>`, trigger: 'input' },
  // Already recreated its overlay on reconnect: kept as the reference. Opened with its open() method.
  { tag: 'uai-datepicker', html: `<uai-datepicker label="Data"></uai-datepicker>`, trigger: '' },
];

const isOpen = (page: E2EPage, tag: string) =>
  page.$eval(tag, (host) => Boolean(host.shadowRoot.querySelector('[popover]:popover-open')));

const move = async (page: E2EPage, tag: string) => {
  await page.$eval(tag, (host) => document.getElementById('target').appendChild(host));
  await page.waitForChanges();
};

const openPanel = async (page: E2EPage, tag: string, trigger: string) => {
  if (trigger) await page.click(`${tag} >>> ${trigger}`);
  else await page.$eval(tag, (host: any) => host.open());
};

const openAndClose = async (page: E2EPage, tag: string, trigger: string, step: string) => {
  await openPanel(page, tag, trigger);
  await page.waitForChanges();
  expect({ tag, step, open: await isOpen(page, tag) }).toEqual({ tag, step, open: true });
  await page.keyboard.press('Escape');
  await page.waitForChanges();
  expect({ tag, step, open: await isOpen(page, tag) }).toEqual({ tag, step, open: false });
};

describe('UaiOverlay consumers moved in the DOM', () => {
  for (const { tag, html, trigger } of CASES) {
    it(`${tag} still opens and closes after being moved`, async () => {
      const page = await newE2EPage({
        html: `<meta charset="utf-8"><div id="source">${html}</div><div id="target"></div>`,
      });
      await openAndClose(page, tag, trigger, 'before moving');
      await move(page, tag);
      await openAndClose(page, tag, trigger, 'after moving');
      // Moving while open closes the panel; it opens again afterwards.
      await openPanel(page, tag, trigger);
      await page.waitForChanges();
      await page.$eval(tag, (host) => document.getElementById('source').appendChild(host));
      await page.waitForChanges();
      expect(await isOpen(page, tag)).toBe(false);
      await openAndClose(page, tag, trigger, 'after moving while open');
    });
  }

  it('uai-dropdown still opens and closes after being moved', async () => {
    const page = await newE2EPage({
      html: `<meta charset="utf-8"><div id="source"><uai-dropdown label="Ações">
        <uai-button slot="activator">Abrir</uai-button>
        <p>Conteúdo</p>
      </uai-dropdown></div><div id="target"></div>`,
    });
    const tag = 'uai-dropdown';
    for (let round = 0; round < 2; round++) {
      await page.$eval(tag, (host: any) => host.setOpen());
      await page.waitForChanges();
      expect(await isOpen(page, tag)).toBe(true);
      await page.keyboard.press('Escape');
      await page.waitForChanges();
      expect(await isOpen(page, tag)).toBe(false);
      await move(page, tag);
    }
  });

  for (const [tag, trigger] of [
    ['uai-select', 'button'],
    ['uai-select-chips', '.select__control'],
  ]) {
    it(`${tag} still reads uai-select-option children added after being moved`, async () => {
      const page = await newE2EPage({
        html: `<meta charset="utf-8"><div id="source"><${tag} label="Número">
          <uai-select-option value="1">Um</uai-select-option>
        </${tag}></div><div id="target"></div>`,
      });
      await move(page, tag);
      await page.$eval(tag, (host) => {
        const option = document.createElement('uai-select-option');
        option.setAttribute('value', '2');
        option.textContent = 'Dois';
        host.appendChild(option);
      });
      await page.waitForChanges();
      await page.click(`${tag} >>> ${trigger}`);
      await page.waitForChanges();
      const labels = await page.$$eval(`${tag} >>> [role="option"]`, (options) =>
        options.map((option) => option.textContent.trim()),
      );
      expect(labels).toEqual(['Um', 'Dois']);
    });
  }

  it('uai-rich-text keeps its content and stays editable after being moved', async () => {
    const page = await newE2EPage({
      html: `<meta charset="utf-8"><div id="source"><uai-rich-text label="Texto" value="<p>Olá</p>"></uai-rich-text></div><div id="target"></div>`,
    });
    const tag = 'uai-rich-text';
    await move(page, tag);
    expect(await page.$eval(tag, (host: any) => host.getContent())).toBe('<p>Olá</p>');

    await page.$eval(tag, (host: any) => host.setFocus());
    await page.keyboard.type(' mundo');
    await page.waitForChanges();
    expect(await page.$eval(tag, (host: any) => host.getContent())).toBe('<p>Olá mundo</p>');
  });
});
