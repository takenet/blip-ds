import { newSpecPage } from '@stencil/core/testing';
import { UaiChipTag } from '../uai-chip-tag';

describe('uai-chip-tag', () => {
  it('renders the system color by default', async () => {
    const page = await newSpecPage({ components: [UaiChipTag], html: '<uai-chip-tag>Texto</uai-chip-tag>' });
    const chip = page.root.shadowRoot.querySelector('.chip');
    expect(chip.classList.contains('chip--system')).toBe(true);
    expect(page.root.shadowRoot.querySelector('uai-icon')).toBeNull();
  });

  it.each(['outline', 'info', 'success', 'warning', 'danger', 'disabled'])('applies the %s color', async (color) => {
    const page = await newSpecPage({
      components: [UaiChipTag],
      html: `<uai-chip-tag color="${color}">Texto</uai-chip-tag>`,
    });
    expect(page.root.shadowRoot.querySelector('.chip').classList.contains(`chip--${color}`)).toBe(true);
  });

  it('maps the legacy default color to system', async () => {
    const page = await newSpecPage({ components: [UaiChipTag], html: '<uai-chip-tag color="default">Texto</uai-chip-tag>' });
    expect(page.root.shadowRoot.querySelector('.chip').classList.contains('chip--system')).toBe(true);
  });

  it('falls back to system for an unknown color', async () => {
    const page = await newSpecPage({ components: [UaiChipTag], html: '<uai-chip-tag color="pink">Texto</uai-chip-tag>' });
    expect(page.root.shadowRoot.querySelector('.chip').classList.contains('chip--system')).toBe(true);
  });

  it('renders the icon and data-test', async () => {
    const page = await newSpecPage({
      components: [UaiChipTag],
      html: '<uai-chip-tag icon="info" data-test="tag">Texto</uai-chip-tag>',
    });
    expect(page.root.shadowRoot.querySelector('uai-icon').getAttribute('name')).toBe('info');
    expect(page.root.shadowRoot.querySelector('uai-icon').getAttribute('size')).toBe('x-small');
    expect(page.root.shadowRoot.querySelector('.chip').getAttribute('data-test')).toBe('tag');
  });

  it('supports filled and outline variants across semantic colors', async () => {
    const page = await newSpecPage({
      components: [UaiChipTag],
      html: '<uai-chip-tag color="success" variant="outline">Ativo</uai-chip-tag>',
    });
    const chip = page.root.shadowRoot.querySelector('.chip');
    expect(chip.classList.contains('chip--success')).toBe(true);
    expect(chip.classList.contains('chip--variant-outline')).toBe(true);
  });

  it('supports sm and md sizes with matching typography and icon scale', async () => {
    const page = await newSpecPage({
      components: [UaiChipTag],
      html: '<uai-chip-tag color="info" size="md" icon="info">Grande</uai-chip-tag>',
    });
    const chip = page.root.shadowRoot.querySelector('.chip');
    expect(chip.classList.contains('chip--size-md')).toBe(true);
    expect(page.root.shadowRoot.querySelector('uai-icon').getAttribute('size')).toBe('small');
    expect(page.root.shadowRoot.querySelector('uai-typo').getAttribute('variant')).toBe('body-base');
    expect(page.root.shadowRoot.querySelector('uai-typo').getAttribute('bold')).toBe('medium');
  });

  it('falls back to filled and sm for unknown variant or size', async () => {
    const page = await newSpecPage({
      components: [UaiChipTag],
      html: '<uai-chip-tag variant="ghost" size="xl">Texto</uai-chip-tag>',
    });
    const chip = page.root.shadowRoot.querySelector('.chip');
    expect(chip.classList.contains('chip--variant-filled')).toBe(true);
    expect(chip.classList.contains('chip--size-sm')).toBe(true);
  });

  it('without clickable or href, it stays a passive div (the same DOM as before)', async () => {
    const page = await newSpecPage({ components: [UaiChipTag], html: '<uai-chip-tag>Texto</uai-chip-tag>' });
    const chip = page.root.shadowRoot.querySelector('.chip');
    expect(chip.tagName).toBe('DIV');
    expect(chip.classList.contains('chip--interactive')).toBe(false);
    expect(page.root.shadowRoot.querySelector('button, a')).toBeNull();
  });

  it('clickable renders a native button that emits uaiClick', async () => {
    const page = await newSpecPage({ components: [UaiChipTag], html: '<uai-chip-tag clickable aria-label="Ir para Nascimento">→ Nascimento</uai-chip-tag>' });
    const button = page.root.shadowRoot.querySelector('button');
    expect(button).not.toBeNull();
    expect(button.getAttribute('type')).toBe('button');
    expect(button.getAttribute('part')).toBe('chip');
    expect(button.classList.contains('chip--interactive')).toBe(true);
    expect(button.getAttribute('aria-label')).toBe('Ir para Nascimento');
    const spy = jest.fn();
    page.root.addEventListener('uaiClick', spy);
    button.click();
    await page.waitForChanges();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('disabled clickable is a disabled button with no uaiClick', async () => {
    const page = await newSpecPage({ components: [UaiChipTag], html: '<uai-chip-tag clickable disabled>Texto</uai-chip-tag>' });
    const button = page.root.shadowRoot.querySelector('button');
    expect(button.hasAttribute('disabled')).toBe(true);
    expect(button.classList.contains('chip--inactive')).toBe(true);
    const spy = jest.fn();
    page.root.addEventListener('uaiClick', spy);
    button.dispatchEvent(new MouseEvent('click'));
    await page.waitForChanges();
    expect(spy).not.toHaveBeenCalled();
  });

  it('href renders a native link with target and rel (noopener for _blank); disabled drops the address', async () => {
    const page = await newSpecPage({
      components: [UaiChipTag],
      html: '<uai-chip-tag href="/jornadas/a" target="_blank" rel="external">Jornada A</uai-chip-tag>',
    });
    const link = page.root.shadowRoot.querySelector('a');
    expect(link.getAttribute('href')).toBe('/jornadas/a');
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('external noopener');
    page.root.disabled = true;
    await page.waitForChanges();
    expect(link.getAttribute('href')).toBeNull();
    expect(link.getAttribute('aria-disabled')).toBe('true');
    expect(link.getAttribute('role')).toBe('link');
  });

  it('the disabled color acts disabled too: no focus, no uaiClick, the link without an address', async () => {
    const page = await newSpecPage({ components: [UaiChipTag], html: '<uai-chip-tag clickable color="disabled">Texto</uai-chip-tag>' });
    const button = page.root.shadowRoot.querySelector('button');
    expect(button.hasAttribute('disabled')).toBe(true);
    expect(button.classList.contains('chip--inactive')).toBe(true);
    const spy = jest.fn();
    page.root.addEventListener('uaiClick', spy);
    button.dispatchEvent(new MouseEvent('click'));
    await page.waitForChanges();
    expect(spy).not.toHaveBeenCalled();
    const link = await newSpecPage({ components: [UaiChipTag], html: '<uai-chip-tag href="/a" color="disabled">Texto</uai-chip-tag>' });
    const anchor = link.root.shadowRoot.querySelector('a');
    expect(anchor.getAttribute('href')).toBeNull();
    expect(anchor.getAttribute('aria-disabled')).toBe('true');
  });

  it('takes its accessible name from the aria-label attribute', async () => {
    const page = await newSpecPage({ components: [UaiChipTag], html: '<uai-chip-tag clickable aria-label="Ir para B">B</uai-chip-tag>' });
    expect(page.root.shadowRoot.querySelector('button').getAttribute('aria-label')).toBe('Ir para B');
  });
});
