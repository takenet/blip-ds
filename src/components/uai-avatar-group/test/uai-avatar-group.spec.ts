import { newSpecPage } from '@stencil/core/testing';
import { UaiAvatarGroup } from '../uai-avatar-group';

const users = [
  { id: '1', name: 'Michael Scott' },
  { id: '2', name: 'Dwight Schrute' },
  { id: '3', name: 'Jim Halpert' },
  { id: '4', name: 'Pam Beesly' },
  { id: '5', name: 'Ryan Howard' },
  { id: '6', name: 'Andy Bernard' },
  { id: '7', name: 'Stanley Hudson' },
];

describe('uai-avatar-group', () => {
  it('renders up to 5 uai-avatar items plus an overflow pill for remaining users', async () => {
    const page = await newSpecPage({
      components: [UaiAvatarGroup],
      html: `<uai-avatar-group></uai-avatar-group>`,
    });
    page.root.users = users;
    await page.waitForChanges();

    expect(page.root.shadowRoot.querySelectorAll('uai-avatar')).toHaveLength(5);
    const overflow = page.root.shadowRoot.querySelector('.avatar-group__overflow');
    expect(overflow).not.toBeNull();
    expect(overflow.textContent).toBe('+2');
    expect(overflow.getAttribute('aria-label')).toBe('+2 pessoas');
    expect(page.root.shadowRoot.querySelector('.avatar-group').getAttribute('aria-label')).toBe('Grupo de avatares');

    page.root.language = 'en_US';
    await page.waitForChanges();
    expect(overflow.getAttribute('aria-label')).toBe('+2 people');
    expect(page.root.shadowRoot.querySelector('.avatar-group').getAttribute('aria-label')).toBe('Avatar group');

    page.root.ariaLabel = 'Membros da equipe';
    await page.waitForChanges();
    expect(page.root.shadowRoot.querySelector('.avatar-group').getAttribute('aria-label')).toBe('Membros da equipe');
  });

  it('accepts users as a JSON string and omits overflow when <= 5', async () => {
    const page = await newSpecPage({
      components: [UaiAvatarGroup],
      html: `<uai-avatar-group size="micro" users='${JSON.stringify(users.slice(0, 3))}'></uai-avatar-group>`,
    });

    expect(page.root.shadowRoot.querySelector('.avatar-group--size-micro')).not.toBeNull();
    expect(page.root.shadowRoot.querySelectorAll('uai-avatar')).toHaveLength(3);
    expect(page.root.shadowRoot.querySelector('.avatar-group__overflow')).toBeNull();
  });

  it('emits uaiClickAvatarGroup on click and Enter/Space only when canClick is true', async () => {
    const page = await newSpecPage({
      components: [UaiAvatarGroup],
      html: `<uai-avatar-group can-click="true"></uai-avatar-group>`,
    });
    const spy = jest.fn();
    page.root.addEventListener('uaiClickAvatarGroup', spy);

    const group = page.root.shadowRoot.querySelector('.avatar-group') as HTMLElement;
    expect(group.getAttribute('role')).toBe('button');
    expect(group.getAttribute('tabindex')).toBe('0');

    group.click();
    group.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    group.dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }));
    expect(spy).toHaveBeenCalledTimes(3);
  });
});
