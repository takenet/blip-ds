import { newE2EPage } from '@stencil/core/testing';

describe('uai-textarea-chat e2e', () => {
  it('submits on Enter and inserts a newline on Shift+Enter without submitting', async () => {
    const page = await newE2EPage();
    await page.setContent('<uai-textarea-chat></uai-textarea-chat>');

    const submitSpy = await page.spyOnEvent('uaiSubmit');
    const textarea = await page.find('uai-textarea-chat >>> textarea');

    await textarea.focus();
    await page.keyboard.type('Linha 1');
    await page.keyboard.down('Shift');
    await page.keyboard.press('Enter');
    await page.keyboard.up('Shift');
    await page.keyboard.type('Linha 2');
    await page.waitForChanges();

    expect(submitSpy).toHaveReceivedEventTimes(0);
    expect(await textarea.getProperty('value')).toBe('Linha 1\nLinha 2');

    await page.keyboard.press('Enter');
    await page.waitForChanges();

    expect(submitSpy).toHaveReceivedEventTimes(1);
    expect(submitSpy).toHaveReceivedEventDetail({ value: 'Linha 1\nLinha 2' });
  });
});
