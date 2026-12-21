import type { Spec } from 'axe-core'

export const a11yRules: NonNullable<Spec['rules']> = [
  {
    id: 'aria-hidden-focus',
    selector:
      '[aria-hidden="true"]:not([data-base-ui-focus-guard]):not([data-base-ui-inert], [data-base-ui-inert] *)',
  },
  {
    id: 'label-content-name-mismatch',
    selector: ':not([role="treeitem"][aria-expanded="true"])',
  },
]
