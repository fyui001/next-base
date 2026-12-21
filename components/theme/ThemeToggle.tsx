'use client'

import { Laptop, Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  useTheme,
  type ThemePreference,
} from '@/components/theme/ThemeProvider'

export interface ThemeToggleLabels {
  trigger: string
  menu: string
  light: string
  dark: string
  system: string
}

const DEFAULT_LABELS: ThemeToggleLabels = {
  trigger: 'Toggle theme',
  menu: 'Theme',
  light: 'Light',
  dark: 'Dark',
  system: 'System',
}

const ICONS = { light: Sun, dark: Moon, system: Laptop }
const PREFERENCES: ThemePreference[] = ['light', 'dark', 'system']

interface ThemeToggleProps {
  className?: string
  variant?: React.ComponentProps<typeof Button>['variant']
  size?: React.ComponentProps<typeof Button>['size']
  labels?: Partial<ThemeToggleLabels>
}

export function ThemeToggle({
  className,
  variant = 'ghost',
  size = 'icon-sm',
  labels,
}: ThemeToggleProps) {
  const { preference, setPreference } = useTheme()
  const text = { ...DEFAULT_LABELS, ...labels }
  const TriggerIcon = ICONS[preference]

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant={variant}
            size={size}
            aria-label={text.trigger}
            className={className}
          >
            <TriggerIcon className="size-4" />
          </Button>
        }
      />
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{text.menu}</DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup
          value={preference}
          onValueChange={(value: ThemePreference) => setPreference(value)}
        >
          {PREFERENCES.map((value) => {
            const Icon = ICONS[value]
            return (
              <DropdownMenuRadioItem key={value} value={value} closeOnClick>
                <Icon />
                {text[value]}
              </DropdownMenuRadioItem>
            )
          })}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
