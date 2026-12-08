import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import {
  Check,
  Chevron,
  Menu,
  OptionButton,
  OptionLabel,
  Trigger,
  Value,
  Wrap,
} from './styles/DropdownSelect.styled.tsx'
import { Field, Label } from './styles/HeaderControl.styled.tsx'

export type DropdownOption = {
  value: string
  label: string
}

export function DropdownSelect({
  label,
  value,
  options,
  onChange,
  stretch = false,
  'data-qa': dataQa,
}: {
  label: string
  value: string
  options: DropdownOption[]
  onChange: (value: string) => void
  stretch?: boolean
  'data-qa'?: string
}) {
  const listId = useId()
  const labelId = useId()
  const wrapRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const selectedIndex = Math.max(
    0,
    options.findIndex((option) => option.value === value),
  )
  const [activeIndex, setActiveIndex] = useState(selectedIndex)
  const selected = options.find((option) => option.value === value) ?? options[0]

  useEffect(() => {
    if (open) setActiveIndex(selectedIndex)
  }, [open, selectedIndex])

  useEffect(() => {
    if (!open) return

    function onPointerDown(event: PointerEvent) {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false)
    }

    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  useLayoutEffect(() => {
    if (!open) return
    const active = wrapRef.current?.querySelector('[data-active="true"]')
    active?.scrollIntoView({ block: 'nearest' })
  }, [activeIndex, open])

  function selectIndex(index: number) {
    const option = options[index]
    if (!option) return
    onChange(option.value)
    setOpen(false)
  }

  function onTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'Tab') {
      setOpen(false)
      return
    }

    if (!open) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        setOpen(true)
      }
      return
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((index) => Math.min(options.length - 1, index + 1))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((index) => Math.max(0, index - 1))
    } else if (event.key === 'Home') {
      event.preventDefault()
      setActiveIndex(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      setActiveIndex(options.length - 1)
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      selectIndex(activeIndex)
    } else if (event.key === 'Escape') {
      event.preventDefault()
      setOpen(false)
    }
  }

  return (
    <Field $stretch={stretch}>
      <Label id={labelId} aria-hidden="true">
        {label}
      </Label>
      <Wrap ref={wrapRef} $open={open} $stretch={stretch}>
        <Trigger
          type="button"
          $open={open}
          $stretch={stretch}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          aria-label={`${label}: ${selected?.label ?? ''}`}
          aria-activedescendant={open ? `${listId}-option-${activeIndex}` : undefined}
          data-qa={dataQa}
          onClick={() => setOpen((current) => !current)}
          onKeyDown={onTriggerKeyDown}
        >
          <Value>{selected?.label ?? ''}</Value>
          <Chevron $open={open} viewBox="0 0 12 12" aria-hidden>
            <path
              d="M2.5 4.5 6 8l3.5-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Chevron>
        </Trigger>
        {open ? (
          <Menu id={listId} role="listbox" aria-labelledby={labelId}>
            {options.map((option, index) => {
              const selectedOption = option.value === value
              const active = index === activeIndex
              return (
                <OptionButton
                  key={option.value}
                  id={`${listId}-option-${index}`}
                  type="button"
                  role="option"
                  $active={active}
                  $selected={selectedOption}
                  aria-selected={selectedOption}
                  data-active={active ? 'true' : undefined}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => selectIndex(index)}
                >
                  <OptionLabel>{option.label}</OptionLabel>
                  {selectedOption ? (
                    <Check viewBox="0 0 14 14" aria-hidden>
                      <path
                        d="M2.5 7.2 5.6 10.2 11.5 3.8"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </Check>
                  ) : null}
                </OptionButton>
              )
            })}
          </Menu>
        ) : null}
      </Wrap>
    </Field>
  )
}
