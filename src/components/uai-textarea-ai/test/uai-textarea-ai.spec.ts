import { newSpecPage } from '@stencil/core/testing';
import { UaiTextareaAi } from '../uai-textarea-ai';

describe('uai-textarea-ai', () => {
  it('keeps send button outline and disabled while empty, and solid active once text is entered', async () => {
    const page = await newSpecPage({
      components: [UaiTextareaAi],
      html: `<uai-textarea-ai></uai-textarea-ai>`,
    });

    const sendBtn = page.root.shadowRoot.querySelector('uai-icon-button');
    expect(sendBtn.getAttribute('variant')).toBe('outline');
    expect(sendBtn.hasAttribute('disabled')).toBe(true);

    page.root.value = 'A';
    await page.waitForChanges();
    expect(sendBtn.getAttribute('variant')).toBe('solid');
    expect(sendBtn.hasAttribute('disabled')).toBe(false);
  });

  it('emits uaiSubmit on Enter without Shift when non-empty and ignores empty submit', async () => {
    const page = await newSpecPage({
      components: [UaiTextareaAi],
      html: `<uai-textarea-ai></uai-textarea-ai>`,
    });
    const onSubmit = jest.fn();
    page.root.addEventListener('uaiSubmit', onSubmit);

    const textarea = page.root.shadowRoot.querySelector('textarea');
    textarea.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    expect(onSubmit).not.toHaveBeenCalled();

    page.root.value = 'Olá Brain';
    await page.waitForChanges();
    textarea.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', shiftKey: true }));
    expect(onSubmit).not.toHaveBeenCalled();

    const imeComposing = new KeyboardEvent('keydown', { key: 'Enter', isComposing: true });
    textarea.dispatchEvent(imeComposing);
    expect(onSubmit).not.toHaveBeenCalled();

    const imeKeyCode = new KeyboardEvent('keydown', { key: 'Enter', keyCode: 229 });
    textarea.dispatchEvent(imeKeyCode);
    expect(onSubmit).not.toHaveBeenCalled();

    textarea.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit.mock.calls[0][0].detail).toEqual({ value: 'Olá Brain' });
  });

  it('shows error state and errorMessage when danger is true', async () => {
    const page = await newSpecPage({
      components: [UaiTextareaAi],
      html: `<uai-textarea-ai danger="true" error-message="Erro ao enviar"></uai-textarea-ai>`,
    });

    expect(page.root.shadowRoot.querySelector('.textarea-ai--error')).not.toBeNull();
    expect(page.root.shadowRoot.querySelector('.textarea-ai__message').textContent).toBe('Erro ao enviar');
    expect(page.root.shadowRoot.querySelector('textarea').getAttribute('aria-invalid')).toBe('true');
  });
});
