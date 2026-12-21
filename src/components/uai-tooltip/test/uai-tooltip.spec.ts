import { newSpecPage } from '@stencil/core/testing';
import { UaiDropdown } from '../../uai-dropdown/uai-dropdown';
import { UaiIcon } from '../../uai-icon/uai-icon';
import { UaiTooltip } from '../uai-tooltip';

describe('uai-tooltip', () => {
  it('preserves the legacy defaults', async () => {
    const page = await newSpecPage({
      components: [UaiTooltip],
      html: '<uai-tooltip><button>Hover me</button></uai-tooltip>',
    });
    const tooltip = page.rootInstance;
    expect(tooltip.tooltipText).toBe('Tooltip');
    expect(tooltip.disabled).toBe(false);
    expect(tooltip.position).toBe('left-center');
    expect(tooltip.maxWidth).toBe(null);
    expect(tooltip.dataTest).toBe(null);
    expect(tooltip.isVisible).toBe(false);
  });

  it('renders the text with uai-typo and links it to the trigger', async () => {
    const page = await newSpecPage({
      components: [UaiTooltip],
      html: '<uai-tooltip tooltip-text="Dica"><button>Hover me</button></uai-tooltip>',
    });
    const tip = page.root.shadowRoot.querySelector('.tooltip__tip');
    const button = page.root.querySelector('button');
    const description = page.root.querySelector('span.uai-tooltip__description');
    expect(tip.getAttribute('role')).toBe('tooltip');
    // The focusable element in the slot is described by a copy of the text in its own tree: an id does not cross the
    // shadow root.
    expect(button.getAttribute('aria-describedby')).toBe(description.id);
    expect(description.textContent).toBe('Dica');
    expect(description.hidden).toBe(true);
    const typo = tip.querySelector('uai-typo');
    expect(typo.getAttribute('variant')).toBe('caption');
    expect(typo.textContent).toBe('Dica');
    expect(page.root.shadowRoot.querySelector('bds-typo')).toBeNull();
  });

  it('keeps the descriptions the trigger had, follows the text and drops the description while disabled', async () => {
    const page = await newSpecPage({
      components: [UaiTooltip],
      html: '<uai-tooltip tooltip-text="Dica"><div><a href="#x" aria-describedby="help">x</a></div><span>texto</span></uai-tooltip>',
    });
    const link = page.root.querySelector('a');
    const description = page.root.querySelector('span.uai-tooltip__description');
    expect(link.getAttribute('aria-describedby')).toBe(`help ${description.id}`);
    expect(page.root.querySelector('span:not([hidden])').hasAttribute('aria-describedby')).toBe(false);

    page.root.setAttribute('tooltip-text', 'Outra');
    await page.waitForChanges();
    expect(description.textContent).toBe('Outra');

    page.root.setAttribute('disabled', '');
    await page.waitForChanges();
    expect(link.getAttribute('aria-describedby')).toBe('help');
    page.root.removeAttribute('disabled');
    await page.waitForChanges();
    expect(link.getAttribute('aria-describedby')).toBe(`help ${description.id}`);
  });

  it('skips a decorative shadow icon before the trigger', async () => {
    const page = await newSpecPage({
      components: [UaiTooltip, UaiIcon],
      html: '<uai-tooltip><span><uai-icon name="info"></uai-icon><button>Salvar</button></span></uai-tooltip>',
    });
    expect(page.root.querySelector('uai-icon').shadowRoot).not.toBeNull();
    expect(page.root.querySelector('button').getAttribute('aria-describedby')).toBe(
      page.root.querySelector('.uai-tooltip__description').id,
    );
  });

  it('describes the button inside a custom element without a shadow root', async () => {
    const page = await newSpecPage({
      components: [UaiTooltip],
      html: '<uai-tooltip><app-save-button><button>Salvar</button></app-save-button></uai-tooltip>',
    });
    expect(page.root.querySelector('button').getAttribute('aria-describedby')).toBe(
      page.root.querySelector('.uai-tooltip__description').id,
    );
  });

  it('does not take the light DOM of a dropdown or a later sibling as the trigger', async () => {
    const page = await newSpecPage({
      components: [UaiTooltip, UaiDropdown],
      html: '<uai-tooltip><div><uai-dropdown><button>Item</button></uai-dropdown><button>Depois</button></div></uai-tooltip>',
    });
    page.root
      .querySelectorAll('button')
      .forEach((button) => expect(button.hasAttribute('aria-describedby')).toBe(false));
  });

  it('converts <br> into line breaks and follows text changes', async () => {
    const page = await newSpecPage({
      components: [UaiTooltip],
      html: '<uai-tooltip tooltip-text="a<br>b"><button>x</button></uai-tooltip>',
    });
    expect(page.rootInstance.textVerify).toBe('a\r\nb');
    page.root.setAttribute('tooltip-text', 'c<BR>d');
    await page.waitForChanges();
    expect(page.rootInstance.textVerify).toBe('c\r\nd');
  });

  it('shows on hover and focus and hides on leave, blur and Escape', async () => {
    const page = await newSpecPage({
      components: [UaiTooltip],
      html: '<uai-tooltip><button>x</button></uai-tooltip>',
    });
    const trigger = page.root.shadowRoot.querySelector('.tooltip__trigger');
    const tip = () => page.root.shadowRoot.querySelector('.tooltip__tip');

    trigger.dispatchEvent(new MouseEvent('mouseenter'));
    await page.waitForChanges();
    expect(tip().classList.contains('tooltip__tip--visible')).toBe(true);
    trigger.dispatchEvent(new MouseEvent('mouseleave'));
    await page.waitForChanges();
    expect(tip().classList.contains('tooltip__tip--visible')).toBe(false);

    trigger.dispatchEvent(new FocusEvent('focusin'));
    await page.waitForChanges();
    expect(tip().classList.contains('tooltip__tip--visible')).toBe(true);
    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, composed: true }));
    await page.waitForChanges();
    expect(tip().classList.contains('tooltip__tip--visible')).toBe(false);

    trigger.dispatchEvent(new FocusEvent('focusin'));
    trigger.dispatchEvent(new FocusEvent('focusout'));
    await page.waitForChanges();
    expect(tip().classList.contains('tooltip__tip--visible')).toBe(false);
  });

  it('does not show while disabled', async () => {
    const page = await newSpecPage({
      components: [UaiTooltip],
      html: '<uai-tooltip disabled><button>x</button></uai-tooltip>',
    });
    const trigger = page.root.shadowRoot.querySelector('.tooltip__trigger');
    trigger.dispatchEvent(new MouseEvent('mouseenter'));
    await page.waitForChanges();
    expect(page.root.shadowRoot.querySelector('.tooltip__tip--visible')).toBeNull();
  });

  it('hides when it becomes disabled while visible', async () => {
    const page = await newSpecPage({
      components: [UaiTooltip],
      html: '<uai-tooltip><button>x</button></uai-tooltip>',
    });
    await page.root.visible();
    await page.waitForChanges();
    expect(page.root.shadowRoot.querySelector('.tooltip__tip--visible')).not.toBeNull();
    page.root.disabled = true;
    await page.waitForChanges();
    expect(page.root.shadowRoot.querySelector('.tooltip__tip--visible')).toBeNull();
  });

  it('toggles visibility with visible() and invisible()', async () => {
    const page = await newSpecPage({
      components: [UaiTooltip],
      html: '<uai-tooltip><button>x</button></uai-tooltip>',
    });
    await page.root.visible();
    await page.waitForChanges();
    expect(page.root.shadowRoot.querySelector('.tooltip__tip--visible')).not.toBeNull();
    await page.root.invisible();
    await page.waitForChanges();
    expect(page.root.shadowRoot.querySelector('.tooltip__tip--visible')).toBeNull();
  });

  it('applies every supported position and falls back for unknown ones', async () => {
    for (const position of ['top-center', 'bottom-left', 'right-bottom', 'left-top']) {
      const page = await newSpecPage({
        components: [UaiTooltip],
        html: `<uai-tooltip position="${position}"><button>x</button></uai-tooltip>`,
      });
      expect(page.root.shadowRoot.querySelector('.tooltip__tip').classList.contains(`tooltip__tip--${position}`)).toBe(
        true,
      );
    }
    const page = await newSpecPage({
      components: [UaiTooltip],
      html: '<uai-tooltip position="nowhere"><button>x</button></uai-tooltip>',
    });
    expect(page.root.shadowRoot.querySelector('.tooltip__tip').classList.contains('tooltip__tip--left-center')).toBe(
      true,
    );
  });

  it('applies maxWidth and dataTest', async () => {
    const page = await newSpecPage({
      components: [UaiTooltip],
      html: '<uai-tooltip max-width="200px" data-test="tt"><button>x</button></uai-tooltip>',
    });
    expect((page.root.shadowRoot.querySelector('.tooltip__tip') as HTMLElement).style.maxWidth).toBe('200px');
    expect(page.root.shadowRoot.querySelector('.tooltip__trigger').getAttribute('data-test')).toBe('tt');
  });

  describe('outside scrolling containers (SOLFAC-292)', () => {
    it('keeps the tip in a layer laid over the wrapped element', async () => {
      const page = await newSpecPage({
        components: [UaiTooltip],
        html: '<uai-tooltip><button>x</button></uai-tooltip>',
      });
      const layer = page.root.shadowRoot.querySelector('.tooltip__layer');
      expect(layer.querySelector('.tooltip__tip')).not.toBeNull();
    });

    const withPopover = async (run: (shown: Set<Element>) => Promise<void>) => {
      const proto = HTMLElement.prototype as unknown as Record<string, unknown>;
      const shown = new Set<Element>();
      proto.popover = null;
      proto.showPopover = function (this: Element) {
        shown.add(this);
      };
      proto.hidePopover = function (this: Element) {
        shown.delete(this);
      };
      const matches = Element.prototype.matches;
      Element.prototype.matches = function (this: Element, selector: string) {
        return selector === ':popover-open' ? shown.has(this) : matches.call(this, selector);
      };
      try {
        await run(shown);
      } finally {
        delete proto.popover;
        delete proto.showPopover;
        delete proto.hidePopover;
        Element.prototype.matches = matches;
      }
    };
    const render = () =>
      newSpecPage({ components: [UaiTooltip], html: '<uai-tooltip><button>x</button></uai-tooltip>' });
    const layerOf = (page: { root: HTMLElement }) => page.root.shadowRoot.querySelector('.tooltip__layer');

    it('opens the layer in the top layer while shown, and closes it after', () =>
      withPopover(async (shown) => {
        const page = await render();
        const layer = layerOf(page);
        expect(layer.getAttribute('popover')).toBe('manual');
        expect(shown.has(layer)).toBe(false);
        await page.root.visible();
        await page.waitForChanges();
        expect(shown.has(layer)).toBe(true);
        await page.root.invisible();
        await page.waitForChanges();
        expect(shown.has(layer)).toBe(false);
      }));

    it('a quick show/hide sequence ends as the last call says, with nothing left open', () =>
      withPopover(async (shown) => {
        const page = await render();
        const layer = layerOf(page);
        const tooltip = page.root as HTMLUaiTooltipElement;
        await tooltip.visible();
        await tooltip.invisible();
        await tooltip.visible();
        await tooltip.invisible();
        await page.waitForChanges();
        expect(shown.has(layer)).toBe(false);
        await tooltip.visible();
        await tooltip.invisible();
        await tooltip.visible();
        await page.waitForChanges();
        expect(shown.has(layer)).toBe(true);
      }));

    it('taken out of the page while shown and put back, it opens again', () =>
      withPopover(async (shown) => {
        const page = await render();
        const tooltip = page.root as HTMLUaiTooltipElement;
        await tooltip.visible();
        await page.waitForChanges();
        const parent = tooltip.parentElement;
        tooltip.remove();
        await page.waitForChanges();
        expect(shown.has(layerOf(page))).toBe(false);
        parent.appendChild(tooltip);
        await page.waitForChanges();
        await tooltip.visible();
        await page.waitForChanges();
        expect(shown.has(layerOf(page))).toBe(true);
      }));

    it('Escape anywhere hides it, the focus staying where it is', async () => {
      const page = await render();
      await (page.root as HTMLUaiTooltipElement).visible();
      await page.waitForChanges();
      page.doc.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
      await page.waitForChanges();
      expect(page.rootInstance.isVisible).toBe(false);
    });
  });
});
