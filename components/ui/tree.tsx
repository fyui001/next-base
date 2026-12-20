'use client'

import * as React from 'react'
import { cn } from 'cn'
import { ChevronRightIcon } from 'lucide-react'

type TreeNode = {
  id: string
  label: string
  icon?: React.ReactNode
  children?: TreeNode[]
}

type VisibleNode = {
  node: TreeNode
  parentId: string | null
}

function flatten(
  nodes: TreeNode[],
  expanded: ReadonlySet<string>,
  parentId: string | null = null,
  out: VisibleNode[] = [],
) {
  for (const node of nodes) {
    out.push({ node, parentId })
    if (node.children?.length && expanded.has(node.id)) {
      flatten(node.children, expanded, node.id, out)
    }
  }
  return out
}

function Tree({
  data,
  expanded,
  defaultExpanded,
  onExpandedChange,
  selected,
  defaultSelected,
  onSelectedChange,
  className,
  ...props
}: Omit<React.ComponentProps<'ul'>, 'children' | 'onSelect'> & {
  data: TreeNode[]
  expanded?: string[]
  defaultExpanded?: string[]
  onExpandedChange?: (ids: string[]) => void
  selected?: string | null
  defaultSelected?: string | null
  onSelectedChange?: (id: string) => void
}) {
  const [ownExpanded, setOwnExpanded] = React.useState<string[]>(
    defaultExpanded ?? [],
  )
  const [ownSelected, setOwnSelected] = React.useState<string | null>(
    defaultSelected ?? null,
  )
  const expandedIds = expanded ?? ownExpanded
  const selectedId = selected === undefined ? ownSelected : selected
  const expandedSet = React.useMemo(() => new Set(expandedIds), [expandedIds])
  const visible = React.useMemo(
    () => flatten(data, expandedSet),
    [data, expandedSet],
  )
  const [focusedId, setFocusedId] = React.useState<string | null>(null)
  const items = React.useRef(new Map<string, HTMLLIElement>())
  const baseId = React.useId()

  const visibleIds = visible.map((entry) => entry.node.id)
  const tabStop =
    (focusedId && visibleIds.includes(focusedId) && focusedId) ||
    (selectedId && visibleIds.includes(selectedId) && selectedId) ||
    visibleIds[0]

  function setExpanded(id: string, open: boolean) {
    if (expandedSet.has(id) === open) {
      return
    }
    const next = open
      ? [...expandedIds, id]
      : expandedIds.filter((item) => item !== id)
    if (expanded === undefined) {
      setOwnExpanded(next)
    }
    onExpandedChange?.(next)
  }

  function select(id: string) {
    if (selected === undefined) {
      setOwnSelected(id)
    }
    onSelectedChange?.(id)
  }

  function focus(id: string) {
    setFocusedId(id)
    items.current.get(id)?.focus()
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLUListElement>) {
    if (!tabStop) {
      return
    }
    const index = visibleIds.indexOf(tabStop)
    const entry = visible[index]
    const hasChildren = Boolean(entry.node.children?.length)
    const open = expandedSet.has(entry.node.id)
    let handled = true
    switch (event.key) {
      case 'ArrowDown':
        if (index < visible.length - 1) {
          focus(visibleIds[index + 1])
        }
        break
      case 'ArrowUp':
        if (index > 0) {
          focus(visibleIds[index - 1])
        }
        break
      case 'ArrowRight':
        if (hasChildren && !open) {
          setExpanded(entry.node.id, true)
        } else if (hasChildren && open) {
          focus(entry.node.children![0].id)
        }
        break
      case 'ArrowLeft':
        if (hasChildren && open) {
          setExpanded(entry.node.id, false)
        } else if (entry.parentId) {
          focus(entry.parentId)
        }
        break
      case 'Home':
        focus(visibleIds[0])
        break
      case 'End':
        focus(visibleIds[visibleIds.length - 1])
        break
      case 'Enter':
      case ' ':
        select(entry.node.id)
        break
      default:
        handled = false
    }
    if (handled) {
      event.preventDefault()
    }
  }

  function renderNodes(nodes: TreeNode[], level: number) {
    return nodes.map((node, index) => {
      const hasChildren = Boolean(node.children?.length)
      const open = hasChildren && expandedSet.has(node.id)
      const isSelected = node.id === selectedId
      return (
        <li
          key={node.id}
          ref={(element) => {
            if (element) {
              items.current.set(node.id, element)
            } else {
              items.current.delete(node.id)
            }
          }}
          role="treeitem"
          data-slot="tree-item"
          aria-labelledby={`${baseId}-${node.id}`}
          aria-level={level}
          aria-setsize={nodes.length}
          aria-posinset={index + 1}
          aria-expanded={hasChildren ? open : undefined}
          aria-selected={isSelected}
          tabIndex={node.id === tabStop ? 0 : -1}
          className="outline-none focus-visible:*:data-[slot=tree-row]:ring-3 focus-visible:*:data-[slot=tree-row]:ring-ring/30 aria-selected:*:data-[slot=tree-row]:bg-accent aria-selected:*:data-[slot=tree-row]:font-medium aria-selected:*:data-[slot=tree-row]:text-accent-foreground"
          onFocus={(event) => {
            if (event.target === event.currentTarget) {
              setFocusedId(node.id)
            }
          }}
        >
          <div
            data-slot="tree-row"
            className="flex h-8 min-w-0 cursor-default items-center gap-1.5 rounded-xl px-2 text-sm transition-colors select-none hover:bg-muted dark:hover:bg-muted/50"
            onClick={(event) => {
              event.stopPropagation()
              select(node.id)
              focus(node.id)
            }}
          >
            {hasChildren ? (
              <span
                aria-hidden
                data-slot="tree-toggle"
                className="flex size-5 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-foreground/10"
                onClick={(event) => {
                  event.stopPropagation()
                  setExpanded(node.id, !open)
                  focus(node.id)
                }}
              >
                <ChevronRightIcon
                  className={cn(
                    'size-4 motion-safe:transition-transform',
                    open && 'rotate-90',
                  )}
                />
              </span>
            ) : (
              <span aria-hidden className="size-5 shrink-0" />
            )}
            {node.icon && (
              <span
                aria-hidden
                className="flex shrink-0 text-muted-foreground [&_svg]:size-4"
              >
                {node.icon}
              </span>
            )}
            <span id={`${baseId}-${node.id}`} className="truncate">
              {node.label}
            </span>
          </div>
          {open && (
            <ul
              role="group"
              data-slot="tree-group"
              className="ms-4 border-s ps-1"
            >
              {renderNodes(node.children!, level + 1)}
            </ul>
          )}
        </li>
      )
    })
  }

  return (
    <ul
      role="tree"
      data-slot="tree"
      className={cn('flex w-full min-w-0 flex-col text-sm', className)}
      onKeyDown={onKeyDown}
      {...props}
    >
      {renderNodes(data, 1)}
    </ul>
  )
}

export { Tree }
export type { TreeNode }
