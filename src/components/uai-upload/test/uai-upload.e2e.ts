import { E2EPage, newE2EPage } from '@stencil/core/testing';

type FileSpec = { name: string; size?: number; type?: string };

const setup = async (content: string) => {
  const page = await newE2EPage({ html: `<uai-theme-provider theme="light">${content}</uai-theme-provider>` });
  // Tests run in parallel tabs; keep this page focused so focus comes only from the test.
  const session = await page.target().createCDPSession();
  await session.send('Emulation.setFocusEmulationEnabled', { enabled: true });
  await page.evaluate(() => {
    const w = window as any;
    w.submissions = [];
    w.events = [];
    document.querySelectorAll('form').forEach((form) =>
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        w.submissions.push(
          [...new FormData(form).entries()].map(([key, value]) => [key, value instanceof File ? value.name : value]),
        );
      }),
    );
    for (const name of ['uaiUploadChange', 'uaiUploadDelete']) {
      document.addEventListener(name, (event: CustomEvent) =>
        w.events.push([name, event.detail.value.map((file: File) => file.name)]),
      );
    }
  });
  return page;
};

const submissions = (page: E2EPage) => page.evaluate(() => (window as any).submissions);
const events = (page: E2EPage) => page.evaluate(() => (window as any).events);

// Drags files over the drop zone with a real DataTransfer, as the browser does.
const drag = (page: E2EPage, files: FileSpec[], types = ['dragenter', 'dragover', 'drop'], selector = 'uai-upload') =>
  page.evaluate(
    (list: FileSpec[], steps: string[], sel: string) => {
      const zone = document.querySelector(sel).shadowRoot.querySelector('.dropzone');
      const data = new DataTransfer();
      list.forEach((file) =>
        data.items.add(new File(['x'.repeat(file.size || 1)], file.name, { type: file.type || '' })),
      );
      steps.forEach((type) =>
        zone.dispatchEvent(
          new DragEvent(type, { dataTransfer: data, bubbles: true, composed: true, cancelable: true }),
        ),
      );
    },
    files,
    types,
    selector,
  );

const drop = async (page: E2EPage, files: FileSpec[], selector?: string) => {
  await drag(page, files, undefined, selector);
  await page.waitForChanges();
};

const shadowText = (page: E2EPage, selector: string) =>
  page.$eval('uai-upload', (el, sel: string) => el.shadowRoot.querySelector(sel)?.textContent ?? null, selector);

const fileNames = (page: E2EPage) =>
  page.$eval('uai-upload', (el) => [...el.shadowRoot.querySelectorAll('.item__name')].map((item) => item.textContent));

const activeElement = (page: E2EPage) =>
  page.evaluate(() => {
    const host = document.activeElement;
    const inner = host?.shadowRoot?.activeElement;
    const deepest = inner?.shadowRoot?.activeElement || inner;
    return {
      host: host?.localName,
      inner: inner?.localName,
      deepest: deepest?.localName,
      label: deepest?.getAttribute('aria-label'),
    };
  });

describe('uai-upload e2e', () => {
  describe('keyboard', () => {
    it('focuses the native file input with Tab and opens the picker with Space', async () => {
      const page = await setup(`<uai-upload title-name="Comprovantes"></uai-upload>`);
      await page.keyboard.press('Tab');
      expect(await activeElement(page)).toEqual(expect.objectContaining({ host: 'uai-upload', inner: 'input' }));

      const [chooser] = await Promise.all([page.waitForFileChooser({ timeout: 5000 }), page.keyboard.press('Space')]);
      expect(chooser.isMultiple()).toBe(false);
      await chooser.cancel();
    });

    // Enter is not native on every browser, so the component turns it into one click on the input. The picker that
    // click opens depends on Chrome counting the key as a user gesture, which is unstable with parallel test tabs, so
    // this test checks the component's part: a single click, with the key's own action prevented.
    it('turns Enter on the focused input into a single click on it', async () => {
      const page = await setup(`<uai-upload title-name="Comprovantes"></uai-upload>`);
      await page.$eval('uai-upload', (el) => {
        const input = el.shadowRoot.querySelector('input');
        const w = window as any;
        w.clicks = 0;
        w.prevented = null;
        input.addEventListener('click', (event) => {
          w.clicks++;
          event.preventDefault();
        });
        input.addEventListener('keydown', (event: KeyboardEvent) => {
          if (event.key === 'Enter') setTimeout(() => (w.prevented = event.defaultPrevented));
        });
      });
      await page.keyboard.press('Tab');
      await page.keyboard.press('Enter');
      await page.waitForChanges();

      expect(
        await page.evaluate(() => ({ clicks: (window as any).clicks, prevented: (window as any).prevented })),
      ).toEqual({
        clicks: 1,
        prevented: true,
      });
    });

    it('shows the focus ring on the drop zone only for keyboard focus', async () => {
      const page = await setup(`<uai-upload title-name="Comprovantes"></uai-upload>`);
      const outline = () =>
        page.$eval('uai-upload', (el) => getComputedStyle(el.shadowRoot.querySelector('.dropzone')).outlineStyle);
      expect(await outline()).toBe('none');
      await page.keyboard.press('Tab');
      expect(await outline()).toBe('solid');
    });

    it('adds the files chosen in the picker and emits uaiUploadChange', async () => {
      const page = await setup(`<uai-upload multiple></uai-upload>`);
      await page.keyboard.press('Tab');
      const [chooser] = await Promise.all([page.waitForFileChooser({ timeout: 3000 }), page.keyboard.press('Enter')]);
      expect(chooser.isMultiple()).toBe(true);
      await chooser.accept([__filename]);
      await page.waitForChanges();
      expect(await fileNames(page)).toEqual(['uai-upload.e2e.ts']);
      expect(await events(page)).toEqual([['uaiUploadChange', ['uai-upload.e2e.ts']]]);
    });
  });

  describe('drag and drop', () => {
    it('shows the drop state while dragging and adds the dropped files', async () => {
      const page = await setup(`<uai-upload multiple></uai-upload>`);
      await drag(page, [{ name: 'a.pdf' }], ['dragenter', 'dragover']);
      await page.waitForChanges();
      const host = await page.find('uai-upload');
      expect(host).toHaveClass('uai-upload--dragging');
      expect(await shadowText(page, '.dropzone__instruction')).toBe('Solte aqui para anexar o arquivo');

      await drag(page, [{ name: 'a.pdf' }, { name: 'b.png', type: 'image/png' }], ['drop']);
      await page.waitForChanges();
      expect(host).not.toHaveClass('uai-upload--dragging');
      expect(await fileNames(page)).toEqual(['a.pdf', 'b.png']);
      expect(await events(page)).toEqual([['uaiUploadChange', ['a.pdf', 'b.png']]]);
      expect(
        await page.$eval('uai-upload', (el) => el.shadowRoot.querySelector('.item__thumbnail').getAttribute('src')),
      ).toMatch(/^blob:/);
    });

    it('keeps the drop state while the drag moves over inner elements', async () => {
      const page = await setup(`<uai-upload></uai-upload>`);
      await drag(page, [{ name: 'a.pdf' }], ['dragenter', 'dragenter', 'dragleave']);
      await page.waitForChanges();
      expect(await page.find('uai-upload')).toHaveClass('uai-upload--dragging');
      await drag(page, [{ name: 'a.pdf' }], ['dragleave']);
      await page.waitForChanges();
      expect(await page.find('uai-upload')).not.toHaveClass('uai-upload--dragging');
    });

    it('replaces the file without multiple', async () => {
      const page = await setup(`<uai-upload></uai-upload>`);
      await drop(page, [{ name: 'a.pdf' }, { name: 'b.pdf' }]);
      await drop(page, [{ name: 'c.pdf' }]);
      expect(await fileNames(page)).toEqual(['c.pdf']);
    });
  });

  describe('limits', () => {
    it('rejects types, sizes and counts with a message tied to the input', async () => {
      const page = await setup(`<uai-upload multiple accept=".pdf" max-file-size="1024" max-files="2"></uai-upload>`);
      // The Stencil e2e page decodes non-ASCII text in the initial HTML as Latin-1, so set the text as a property.
      await page.$eval('uai-upload', (el: HTMLUaiUploadElement) => (el.subtitle = 'PDF até 1 KB'));
      await page.waitForChanges();
      await drop(page, [{ name: 'a.pdf' }, { name: 'b.exe' }, { name: 'c.pdf', size: 4096 }]);
      expect(await fileNames(page)).toEqual(['a.pdf']);
      expect(await shadowText(page, '.message')).toBe(
        'O arquivo b.exe não está em um formato aceito. O arquivo c.pdf passa do tamanho máximo de 1 KB.',
      );

      await drop(page, [{ name: 'd.pdf' }, { name: 'e.pdf' }]);
      expect(await fileNames(page)).toEqual(['a.pdf', 'd.pdf']);
      expect(await shadowText(page, '.message')).toBe('Você pode anexar até 2 arquivos.');

      const input = await page.$eval('uai-upload', (el) => {
        const field = el.shadowRoot.querySelector('input');
        const ids = field.getAttribute('aria-describedby').split(' ');
        return {
          invalid: field.getAttribute('aria-invalid'),
          described: ids.map((id) => el.shadowRoot.getElementById(id).textContent),
        };
      });
      expect(input.invalid).toBe('true');
      expect(input.described).toEqual(['PDF até 1 KB', '2 arquivos', 'Você pode anexar até 2 arquivos.']);
      expect(await shadowText(page, '.live')).toBe('Adicionado: d.pdf. Você pode anexar até 2 arquivos.');
    });

    it('uses data-accept over accept', async () => {
      const page = await setup(`<uai-upload multiple accept=".png" data-accept='[".pdf"]'></uai-upload>`);
      await drop(page, [{ name: 'a.pdf' }, { name: 'b.png' }]);
      expect(await fileNames(page)).toEqual(['a.pdf']);
    });
  });

  describe('remove', () => {
    it('removes a file from its button, emits the events and moves the focus', async () => {
      const page = await setup(`<uai-upload multiple dt-button-delete="del"></uai-upload>`);
      await drop(page, [{ name: 'a.pdf' }, { name: 'b.pdf' }]);
      const button = await page.find('uai-upload >>> [data-test="del-0"] >>> button');
      expect(button.getAttribute('aria-label')).toBe('Remover a.pdf');
      await button.click();
      await page.waitForChanges();

      expect(await fileNames(page)).toEqual(['b.pdf']);
      expect((await events(page)).slice(1)).toEqual([
        ['uaiUploadDelete', ['a.pdf']],
        ['uaiUploadChange', ['b.pdf']],
      ]);
      expect(await shadowText(page, '.live')).toBe('Removido: a.pdf.');
      expect((await activeElement(page)).label).toBe('Remover b.pdf');

      await page.keyboard.press('Enter');
      await page.waitForChanges();
      expect(await fileNames(page)).toEqual([]);
      expect(await activeElement(page)).toEqual(expect.objectContaining({ inner: 'input' }));
    });

    it('removes by method', async () => {
      const page = await setup(`<uai-upload multiple></uai-upload>`);
      await drop(page, [{ name: 'a.pdf' }, { name: 'b.pdf' }, { name: 'c.pdf' }]);
      await page.$eval('uai-upload', (el: any) => el.deleteFile(1));
      await page.waitForChanges();
      expect(await fileNames(page)).toEqual(['a.pdf', 'c.pdf']);
      await page.$eval('uai-upload', (el: any) => el.deleteAllFiles());
      await page.waitForChanges();
      expect(await fileNames(page)).toEqual([]);
      expect((await events(page)).slice(-2)).toEqual([
        ['uaiUploadDelete', ['a.pdf', 'c.pdf']],
        ['uaiUploadChange', []],
      ]);
    });
  });

  describe('file states', () => {
    it('shows the progress and the result of each file', async () => {
      const page = await setup(`<uai-upload multiple></uai-upload>`);
      await drop(page, [{ name: 'a.pdf' }, { name: 'b.pdf' }]);
      await page.$eval('uai-upload', async (el: any) => {
        await el.setFileState(0, 'uploading', 30);
        await el.setFileState(1, 'error', undefined, 'Arquivo corrompido.');
      });
      await page.waitForChanges();
      expect(await shadowText(page, '.item--uploading .item__description')).toContain('Enviando 30%');
      expect(await page.find('uai-upload >>> .item--uploading uai-spinner')).not.toBeNull();
      expect(await shadowText(page, '.item--error .item__error')).toBe('Arquivo corrompido.');

      await page.$eval('uai-upload', (el: any) => el.setFileState(0, 'done'));
      await page.waitForChanges();
      expect(await page.find('uai-upload >>> uai-spinner')).toBeNull();
      expect(await shadowText(page, '.item--done .item__description')).toContain('Concluído');
    });

    it.each(['list', 'image'])('keeps the item height through the whole upload in the %s layout', async (layout) => {
      const page = await setup(`<uai-upload multiple list-layout="${layout}"></uai-upload>`);
      await drop(page, [{ name: 'a.pdf' }, { name: 'b.pdf' }]);
      const heights: number[] = [];
      for (const [state, progress] of [['idle'], ['uploading', 45], ['processing'], ['done']] as [string, number?][]) {
        await page.$eval('uai-upload', (el: any, next, value) => el.setFileState(0, next, value), state, progress);
        await page.waitForChanges();
        heights.push(
          await page.$eval('uai-upload', (el) => el.shadowRoot.querySelector('.item').getBoundingClientRect().height),
        );
      }
      expect(new Set(heights).size).toBe(1);

      await page.$eval('uai-upload', (el: any) => el.setFileState(1, 'error', undefined, 'Tente de novo.'));
      await page.waitForChanges();
      const [sibling, failed] = await page.$eval('uai-upload', (el) =>
        Array.from(el.shadowRoot.querySelectorAll('.item')).map((item) => item.getBoundingClientRect().height),
      );
      expect(sibling).toBe(heights[0]);
      expect(failed).toBeGreaterThan(sibling);
    });
  });

  describe('form', () => {
    it('submits each file under its name and nothing without a name', async () => {
      const page = await setup(`
        <form>
          <uai-upload id="named" name="anexos" multiple></uai-upload>
          <uai-upload id="unnamed" multiple></uai-upload>
          <button id="submit">Enviar</button>
        </form>`);
      await drop(page, [{ name: 'a.pdf' }, { name: 'b.pdf' }], '#named');
      await drop(page, [{ name: 'c.pdf' }], '#unnamed');
      await page.click('#submit');
      expect(await submissions(page)).toEqual([
        [
          ['anexos', 'a.pdf'],
          ['anexos', 'b.pdf'],
        ],
      ]);
    });

    it('clears the files on reset and emits uaiUploadChange', async () => {
      const page = await setup(`
        <form>
          <uai-upload name="anexos"></uai-upload>
          <button id="reset" type="reset">Limpar</button>
          <button id="submit">Enviar</button>
        </form>`);
      await drop(page, [{ name: 'a.pdf' }]);
      await page.click('#reset');
      await page.waitForChanges();
      expect(await fileNames(page)).toEqual([]);
      expect((await events(page)).pop()).toEqual(['uaiUploadChange', []]);
      await page.click('#submit');
      expect(await submissions(page)).toEqual([[]]);
    });

    it('blocks the submission while required and empty, with the message tied to the input', async () => {
      const page = await setup(`
        <form>
          <uai-upload name="anexos" required required-error-message="Anexe o comprovante."></uai-upload>
          <button id="submit">Enviar</button>
        </form>`);
      await page.click('#submit');
      await page.waitForChanges();
      expect(await submissions(page)).toEqual([]);
      expect(await shadowText(page, '.message')).toBe('Anexe o comprovante.');
      expect(
        await page.$eval('uai-upload', (el) => el.shadowRoot.querySelector('input').getAttribute('aria-invalid')),
      ).toBe('true');

      await drop(page, [{ name: 'a.pdf' }]);
      expect(await shadowText(page, '.message')).toBeNull();
      await page.click('#submit');
      expect(await submissions(page)).toEqual([[['anexos', 'a.pdf']]]);
    });

    it('follows a disabled fieldset', async () => {
      const page = await setup(`
        <form>
          <fieldset id="group">
            <uai-upload name="anexos"></uai-upload>
          </fieldset>
          <button id="submit">Enviar</button>
        </form>`);
      await drop(page, [{ name: 'a.pdf' }]);
      await page.$eval('#group', (el: HTMLFieldSetElement) => (el.disabled = true));
      await page.waitForChanges();

      expect(await page.find('uai-upload')).toHaveClass('uai-upload--disabled');
      expect(await page.$eval('uai-upload', (el) => el.shadowRoot.querySelector('input').disabled)).toBe(true);
      const remove = await page.find('uai-upload >>> .item__remove >>> button');
      expect(remove).toHaveAttribute('disabled');
      await drop(page, [{ name: 'b.pdf' }]);
      expect(await fileNames(page)).toEqual(['a.pdf']);
      await page.click('#submit');
      expect(await submissions(page)).toEqual([[]]);

      await page.$eval('#group', (el: HTMLFieldSetElement) => (el.disabled = false));
      await page.waitForChanges();
      expect(await page.find('uai-upload')).not.toHaveClass('uai-upload--disabled');
      await page.click('#submit');
      expect((await submissions(page))[1]).toEqual([['anexos', 'a.pdf']]);
    });
  });

  describe('legacy attributes', () => {
    it('reads show-list-preview="false" and the data-test attributes', async () => {
      const page = await setup(
        `<uai-upload multiple show-list-preview="false" dt-input-files="in" dt-label-add-file="label"></uai-upload>`,
      );
      await drop(page, [{ name: 'a.pdf' }, { name: 'b.pdf' }]);
      expect(await page.find('uai-upload >>> .list')).toBeNull();
      expect(await page.find('uai-upload >>> [data-test="in"]')).not.toBeNull();
      expect(await page.find('uai-upload >>> [data-test="label"]')).not.toBeNull();
    });
  });

  describe('attachments row', () => {
    const fade = (page: E2EPage) =>
      page.$eval('uai-upload', (el) => el.shadowRoot.querySelector('.list').getAttribute('data-fade'));
    const scrollTo = async (page: E2EPage, position: 'start' | 'middle' | 'end') => {
      await page.$eval(
        'uai-upload',
        (el, where: string) => {
          const list = el.shadowRoot.querySelector('.list');
          const max = list.scrollWidth - list.clientWidth;
          const sign = getComputedStyle(list).direction === 'rtl' ? -1 : 1;
          list.scrollLeft = sign * (where === 'start' ? 0 : where === 'end' ? max : max / 2);
          list.dispatchEvent(new Event('scroll'));
        },
        position,
      );
      await page.waitForChanges();
    };
    const files = ['a.pdf', 'b.pdf', 'c.pdf', 'd.pdf', 'e.pdf', 'f.pdf'].map((name) => ({ name }));

    it('is the default: horizontal attachments in a row above the drop zone, as wide as their content', async () => {
      const page = await setup(`<uai-upload multiple></uai-upload>`);
      await drop(page, [
        { name: 'foto.png', type: 'image/png' },
        { name: 'contrato-de-prestacao-de-servicos-assinado-pelas-duas-partes.pdf', type: 'application/pdf' },
      ]);

      const layout = await page.$eval('uai-upload', (el) => {
        const root = el.shadowRoot;
        const list = root.querySelector('.list');
        const zone = root.querySelector('.dropzone').getBoundingClientRect();
        const items = [...root.querySelectorAll('.item')].map((item) => item.getBoundingClientRect());
        const media = root.querySelector('.item__media').getBoundingClientRect();
        return {
          attribute: el.getAttribute('list-layout'),
          listAbove: list.getBoundingClientRect().bottom <= zone.top,
          sameRow: items.every((rect) => rect.top === items[0].top),
          overflow: getComputedStyle(list).overflowX,
          snap: getComputedStyle(list).scrollSnapType,
          widths: items.map((rect) => rect.width),
          media: [media.width, media.height],
        };
      });
      expect(layout).toEqual(
        expect.objectContaining({
          attribute: 'list',
          listAbove: true,
          sameRow: true,
          overflow: 'auto',
          snap: 'x mandatory',
          media: [40, 40],
        }),
      );
      // A short name gets the 160px minimum; a long one stops at width/panel (288px) with an ellipsis.
      expect(layout.widths[0]).toBe(160);
      expect(layout.widths[1]).toBe(288);
    });

    it('fades only the edges that still hide attachments', async () => {
      const page = await setup(`<uai-upload multiple style="width: 400px"></uai-upload>`);
      await drop(page, files);
      expect(await fade(page)).toBe('right');
      await scrollTo(page, 'middle');
      expect(await fade(page)).toBe('left right');
      await scrollTo(page, 'end');
      expect(await fade(page)).toBe('left');
    });

    it('shows 120px cards with a square thumbnail and the remove action over it with list-layout="image"', async () => {
      const page = await setup(`<uai-upload multiple list-layout="image" style="width: 400px"></uai-upload>`);
      await drop(page, files);

      const card = await page.$eval('uai-upload', (el) => {
        const root = el.shadowRoot;
        const item = root.querySelector('.item').getBoundingClientRect();
        const media = root.querySelector('.item__media').getBoundingClientRect();
        const remove = root.querySelector('.item__remove').getBoundingClientRect();
        return {
          width: item.width,
          square: media.width === media.height,
          removeOverMedia: remove.top >= media.top && remove.bottom <= media.bottom && remove.right <= media.right,
        };
      });
      expect(card).toEqual({ width: 120, square: true, removeOverMedia: true });
      expect(await fade(page)).toBe('right');
    });

    it('recreates image previews and observes resizes after reconnecting', async () => {
      const page = await setup(`<uai-upload multiple style="width: 400px"></uai-upload>`);
      await drop(page, [{ name: 'a.png', type: 'image/png' }, { name: 'b.pdf' }]);
      const thumbnail = () => page.$eval('uai-upload', (el) => el.shadowRoot.querySelector('img').src);
      const previous = await thumbnail();
      await page.$eval('uai-upload', (el) => el.parentElement.appendChild(el));
      await page.waitForChanges();
      expect(await thumbnail()).not.toBe(previous);
      expect(await fade(page)).toBeNull();
      await page.$eval('uai-upload', (el) => (el.style.width = '240px'));
      await page.waitForFunction(() =>
        document.querySelector('uai-upload').shadowRoot.querySelector('.list').hasAttribute('data-fade'),
      );
      expect(await fade(page)).toBe('right');
    });

    it('places the remove action on the left in RTL image cards', async () => {
      const page = await setup(`<uai-upload dir="rtl" list-layout="image"></uai-upload>`);
      await drop(page, [{ name: 'a.pdf' }]);
      const onLeft = await page.$eval('uai-upload', (el) => {
        const media = el.shadowRoot.querySelector('.item__media').getBoundingClientRect();
        const remove = el.shadowRoot.querySelector('.item__remove').getBoundingClientRect();
        return remove.left - media.left < media.right - remove.right;
      });
      expect(onLeft).toBe(true);
    });

    describe('loading file first', () => {
      const nine = Array.from({ length: 9 }, (_, index) => ({ name: `${index + 1}.pdf` }));
      const setState = (page: E2EPage, index: number, state: string, progress?: number) =>
        page.$eval('uai-upload', (el: any, ...args) => el.setFileState(...args), index, state, progress);
      const firstItem = (page: E2EPage) =>
        page.$eval('uai-upload', (el) => {
          const list = el.shadowRoot.querySelector('.list').getBoundingClientRect();
          const item = el.shadowRoot.querySelector('.item');
          const box = item.getBoundingClientRect();
          return {
            name: item.querySelector('.item__name').textContent,
            visible: box.left >= list.left - 1 && box.right <= list.right + 1,
          };
        });
      const scrollLeft = (page: E2EPage) =>
        page.$eval('uai-upload', (el) => Math.abs(el.shadowRoot.querySelector('.list').scrollLeft));

      it.each(['ltr', 'rtl'])('brings the last of nine files to the visible start when it begins to load in %s', async (dir) => {
        const page = await setup(`<uai-upload dir="${dir}" multiple style="width: 400px"></uai-upload>`);
        await drop(page, nine);
        await scrollTo(page, 'end');
        expect(await firstItem(page)).toEqual({ name: '1.pdf', visible: false });

        await setState(page, 8, 'uploading', 0);
        await page.waitForFunction(
          () => document.querySelector('uai-upload').shadowRoot.querySelector('.list').scrollLeft === 0,
        );
        expect(await firstItem(page)).toEqual({ name: '9.pdf', visible: true });
      });

      it('keeps the files still loading in view when another one finishes', async () => {
        const page = await setup(`<uai-upload multiple style="width: 400px"></uai-upload>`);
        await drop(page, nine);
        await setState(page, 6, 'uploading', 0);
        await setState(page, 8, 'uploading', 0);
        await page.waitForChanges();
        await page.waitForFunction(
          () => document.querySelector('uai-upload').shadowRoot.querySelector('.list').scrollLeft === 0,
          { timeout: 3000 },
        );
        expect(await firstItem(page)).toEqual({ name: '7.pdf', visible: true });

        await setState(page, 6, 'done');
        await page.waitForChanges();
        // Scroll snapping follows the finished file on the next frames; the row has to stay at the start.
        const positions = await page.$eval('uai-upload', async (el) => {
          const list = el.shadowRoot.querySelector('.list');
          const samples: number[] = [];
          for (let i = 0; i < 20; i++) {
            await new Promise((resolve) => requestAnimationFrame(resolve));
            samples.push(list.scrollLeft);
          }
          return samples;
        });
        expect(Math.max(...positions)).toBe(0);
        expect(await firstItem(page)).toEqual({ name: '9.pdf', visible: true });
      });

      it('does not scroll again on each progress update', async () => {
        const page = await setup(`<uai-upload multiple style="width: 400px"></uai-upload>`);
        await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
        await drop(page, nine);
        await setState(page, 8, 'uploading', 10);
        await page.waitForChanges();
        await scrollTo(page, 'end');
        const position = await scrollLeft(page);

        await setState(page, 8, 'uploading', 60);
        await page.waitForChanges();
        // The text of the percentage may change the width of the item by a few pixels.
        expect(Math.abs((await scrollLeft(page)) - position)).toBeLessThan(10);
      });

      it('keeps the keyboard focus on the same file while the list is reordered', async () => {
        const page = await setup(`<uai-upload multiple style="width: 400px"></uai-upload>`);
        await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
        await drop(page, nine);
        for (let i = 0; i < 6; i++) await page.keyboard.press('Tab');
        expect((await activeElement(page)).label).toBe('Remover 6.pdf');
        const position = await scrollLeft(page);
        expect(position).toBeGreaterThan(0);

        // Another file starts: the focus and the scroll stay with the user.
        await setState(page, 8, 'uploading', 0);
        await page.waitForChanges();
        expect((await activeElement(page)).label).toBe('Remover 6.pdf');
        expect(await scrollLeft(page)).toBeGreaterThan(0);

        // The focused file itself starts and finishes, moving in the list both times.
        await setState(page, 5, 'uploading', 0);
        await page.waitForChanges();
        expect((await activeElement(page)).label).toBe('Remover 6.pdf');
        await setState(page, 5, 'done');
        await page.waitForChanges();
        expect((await activeElement(page)).label).toBe('Remover 6.pdf');
      });

      it('moves the focus to the neighbor on screen after removing a reordered file', async () => {
        const page = await setup(`<uai-upload multiple></uai-upload>`);
        await drop(page, [{ name: 'a.pdf' }, { name: 'b.pdf' }, { name: 'c.pdf' }]);
        await setState(page, 2, 'uploading', 0);
        await page.waitForChanges();
        await page.keyboard.press('Tab');
        expect((await activeElement(page)).label).toBe('Remover c.pdf');
        await page.keyboard.press('Enter');
        await page.waitForChanges();
        expect(await fileNames(page)).toEqual(['a.pdf', 'b.pdf']);
        expect((await activeElement(page)).label).toBe('Remover a.pdf');
      });
    });

    it('mirrors the faded edges in RTL', async () => {
      const page = await setup(`<uai-upload dir="rtl" multiple style="width: 400px"></uai-upload>`);
      await drop(page, files);
      expect(await fade(page)).toBe('left');
      await scrollTo(page, 'end');
      expect(await fade(page)).toBe('right');
    });

    it('does not fade when the attachments fit', async () => {
      const page = await setup(`<uai-upload multiple></uai-upload>`);
      await drop(page, [{ name: 'a.pdf' }]);
      expect(await fade(page)).toBeNull();
    });
  });

  describe('motion', () => {
    it('transitions the drop zone with duration/fast and removes the transition with reduced motion', async () => {
      const page = await setup(`<uai-upload></uai-upload>`);
      const style = () =>
        page.$eval('uai-upload', (el) => {
          const zone = getComputedStyle(el.shadowRoot.querySelector('.dropzone'));
          return { property: zone.transitionProperty, duration: zone.transitionDuration };
        });
      const { property, duration } = await style();
      expect(property).toBe('border-color, background-color');
      expect(duration).toBe('0.15s, 0.15s');

      await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
      expect((await style()).duration).toBe('0s');
    });
  });
});
