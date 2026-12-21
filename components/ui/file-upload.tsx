'use client'

import * as React from 'react'
import { cn } from 'cn'
import { FileIcon, UploadIcon, XIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'

type FileUploadRejection = 'type' | 'size'

type FileUploadLabels = {
  prompt: string
  hint: string
  files: string
  rejected: string
  remove: (name: string) => string
  rejection: (reason: FileUploadRejection, maxSize: string) => string
  size: (bytes: number) => string
}

const UNITS = ['byte', 'kilobyte', 'megabyte', 'gigabyte'] as const

function formatBytes(bytes: number, locale?: Intl.LocalesArgument) {
  let value = bytes
  let unit = 0
  while (value >= 1024 && unit < UNITS.length - 1) {
    value /= 1024
    unit += 1
  }
  return new Intl.NumberFormat(locale, {
    style: 'unit',
    unit: UNITS[unit],
    unitDisplay: 'short',
    maximumFractionDigits: unit === 0 ? 0 : 1,
  }).format(value)
}

const DEFAULT_LABELS: FileUploadLabels = {
  prompt: 'Drop files here or choose files',
  hint: '',
  files: 'Chosen files',
  rejected: 'Files not added',
  remove: (name) => `Remove ${name}`,
  rejection: (reason, maxSize) =>
    reason === 'size'
      ? `Larger than ${maxSize}`
      : 'This type of file is not accepted',
  size: (bytes) => formatBytes(bytes),
}

function matchesAccept(file: File, accept?: string) {
  if (!accept) {
    return true
  }
  const name = file.name.toLowerCase()
  const type = file.type.toLowerCase()
  return accept
    .split(',')
    .map((token) => token.trim().toLowerCase())
    .filter(Boolean)
    .some((token) => {
      if (token.startsWith('.')) {
        return name.endsWith(token)
      }
      if (token.endsWith('/*')) {
        return type.startsWith(token.slice(0, -1))
      }
      return type === token
    })
}

function splitName(name: string) {
  const dot = name.lastIndexOf('.')
  return dot > 0 ? [name.slice(0, dot), name.slice(dot)] : [name, '']
}

function FileName({ name }: { name: string }) {
  const [base, extension] = splitName(name)
  return (
    <span
      data-slot="file-upload-name"
      title={name}
      className="flex min-w-0 font-medium whitespace-nowrap"
    >
      <span className="truncate">{base}</span>
      {extension}
    </span>
  )
}

function FileUpload({
  id,
  name,
  value,
  defaultValue,
  onValueChange,
  accept,
  multiple = false,
  maxSize,
  disabled = false,
  labels,
  className,
  'aria-invalid': ariaInvalid,
  'aria-describedby': ariaDescribedBy,
}: {
  id?: string
  name?: string
  value?: File[]
  defaultValue?: File[]
  onValueChange?: (files: File[]) => void
  accept?: string
  multiple?: boolean
  maxSize?: number
  disabled?: boolean
  labels?: Partial<FileUploadLabels>
  className?: string
  'aria-invalid'?: boolean
  'aria-describedby'?: string
}) {
  const words = { ...DEFAULT_LABELS, ...labels }
  const generatedId = React.useId()
  const inputId = id ?? generatedId
  const hintId = `${inputId}-hint`
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [ownFiles, setOwnFiles] = React.useState<File[]>(defaultValue ?? [])
  const [rejected, setRejected] = React.useState<
    { file: File; reason: FileUploadRejection }[]
  >([])
  const [dragging, setDragging] = React.useState(false)
  const files = value ?? ownFiles
  const maxSizeText = maxSize === undefined ? '' : words.size(maxSize)

  function commit(next: File[]) {
    if (value === undefined) {
      setOwnFiles(next)
    }
    onValueChange?.(next)
  }

  function add(list: FileList | null) {
    if (!list || disabled) {
      return
    }
    const accepted: File[] = []
    const refused: { file: File; reason: FileUploadRejection }[] = []
    for (const file of Array.from(list)) {
      if (!matchesAccept(file, accept)) {
        refused.push({ file, reason: 'type' })
      } else if (maxSize !== undefined && file.size > maxSize) {
        refused.push({ file, reason: 'size' })
      } else {
        accepted.push(file)
      }
    }
    setRejected(refused)
    if (accepted.length === 0) {
      return
    }
    commit(multiple ? [...files, ...accepted] : accepted.slice(0, 1))
  }

  function remove(index: number) {
    commit(files.filter((_, position) => position !== index))
    inputRef.current?.focus()
  }

  const describedBy =
    [words.hint ? hintId : null, ariaDescribedBy].filter(Boolean).join(' ') ||
    undefined

  return (
    <div
      data-slot="file-upload"
      data-disabled={disabled || undefined}
      className={cn('flex w-full min-w-0 flex-col gap-3', className)}
    >
      <label
        htmlFor={inputId}
        data-slot="file-upload-dropzone"
        data-dragging={dragging || undefined}
        className="flex min-w-0 cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-control-border bg-input/30 px-4 py-6 text-center text-sm transition-[color,box-shadow,background-color] duration-200 hover:bg-input/50 has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/30 has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 data-dragging:border-ring data-dragging:bg-muted in-data-disabled:pointer-events-none in-data-disabled:opacity-50"
        onDragEnter={(event) => {
          event.preventDefault()
          if (!disabled) {
            setDragging(true)
          }
        }}
        onDragOver={(event) => {
          event.preventDefault()
        }}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node)) {
            setDragging(false)
          }
        }}
        onDrop={(event) => {
          event.preventDefault()
          setDragging(false)
          add(event.dataTransfer.files)
        }}
      >
        <input
          ref={inputRef}
          id={inputId}
          name={name}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          aria-invalid={ariaInvalid || undefined}
          aria-describedby={describedBy}
          className="sr-only"
          onChange={(event) => {
            add(event.currentTarget.files)
            event.currentTarget.value = ''
          }}
        />
        <UploadIcon aria-hidden className="size-5 text-muted-foreground" />
        <span className="font-medium">{words.prompt}</span>
        {words.hint && (
          <span
            id={hintId}
            aria-hidden
            className="text-xs text-muted-foreground"
          >
            {words.hint}
          </span>
        )}
      </label>
      {files.length > 0 && (
        <ul
          aria-label={words.files}
          data-slot="file-upload-list"
          className="flex min-w-0 flex-col gap-2"
        >
          {files.map((file, index) => (
            <li
              key={`${file.name}-${file.size}-${file.lastModified}-${index}`}
              data-slot="file-upload-item"
              className="flex min-w-0 items-center gap-3 rounded-2xl border bg-card px-3 py-2 text-sm"
            >
              <FileIcon
                aria-hidden
                className="size-4 shrink-0 text-muted-foreground"
              />
              <span className="flex min-w-0 flex-1 flex-col">
                <FileName name={file.name} />
                <span className="text-xs text-muted-foreground">
                  {words.size(file.size)}
                </span>
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                disabled={disabled}
                aria-label={words.remove(file.name)}
                onClick={() => remove(index)}
              >
                <XIcon />
              </Button>
            </li>
          ))}
        </ul>
      )}
      {rejected.length > 0 && (
        <ul
          aria-label={words.rejected}
          data-slot="file-upload-rejected"
          className="flex min-w-0 flex-col gap-2"
        >
          {rejected.map(({ file, reason }, index) => (
            <li
              key={`${file.name}-${index}`}
              className="flex min-w-0 flex-col rounded-2xl border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive dark:bg-destructive/10"
            >
              <FileName name={file.name} />
              <span className="text-xs">
                {words.rejection(reason, maxSizeText)}
              </span>
            </li>
          ))}
        </ul>
      )}
      <span aria-live="polite" className="sr-only">
        {rejected
          .map(
            ({ file, reason }) =>
              `${file.name}: ${words.rejection(reason, maxSizeText)}`,
          )
          .join('. ')}
      </span>
    </div>
  )
}

export { FileUpload, formatBytes }
export type { FileUploadLabels, FileUploadRejection }
