// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=4182-1055
// source=src/components/uai-breadcrumb/uai-breadcrumb.tsx
// component=UaiBreadcrumb
import figma from 'figma';

const instance = figma.selectedInstance;
const hierarchy = instance.getEnum('hierarchy', {
  '1-level': 'one',
  '2-levels': 'two',
  '3-levels': 'three',
  collapsed: 'collapsed',
  full: 'full',
  empty: 'empty',
});
const editing = instance.getEnum('editing', {
  disabled: false,
  available: true,
  editing: true,
  error: true,
});

const itemsByHierarchy = {
  empty: '[]',
  one: '[{ label: "Início" }]',
  two: '[{ label: "Início", href: "/" }, { label: "Configurações" }]',
  three: '[{ label: "Início", href: "/" }, { label: "Canais", href: "/canais" }, { label: "WhatsApp" }]',
  collapsed:
    '[{ label: "Início", href: "/" }, { label: "Bot", href: "/bot" }, { label: "Canais", href: "/canais" }, { label: "WhatsApp" }]',
  full: '[{ label: "Início", href: "/" }, { label: "Bot", href: "/bot" }, { label: "Canais", href: "/canais" }, { label: "WhatsApp" }]',
};

const attrs = [` items={${itemsByHierarchy[hierarchy]}}`, editing ? ' editable' : ''].join('');

export default {
  example: figma.code`<UaiBreadcrumb${attrs} />`,
  imports: ['import { UaiBreadcrumb } from "blip-ds-react/dist/components"'],
  id: 'uai-breadcrumb',
  metadata: { nestable: true },
};
