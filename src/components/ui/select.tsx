"use client"

import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronDown, Check, X, Search } from "lucide-react"
import { cn } from "@/lib/utils"

export interface SelectOption {
  value: string
  label: string
  icon?: React.ReactNode
  disabled?: boolean
}

export interface SelectProps {
  options: SelectOption[]
  value?: string | string[]
  defaultValue?: string
  onValueChange?: (value: string | string[]) => void
  placeholder?: string
  searchable?: boolean
  multiple?: boolean
  disabled?: boolean
  label?: string
  error?: string
  className?: string
}

function Select({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Select an option",
  searchable = false,
  multiple = false,
  disabled = false,
  label,
  error,
  className,
}: SelectProps) {
  const [open, setOpen] = React.useState(false)
  const [search, setSearch] = React.useState("")
  const [selected, setSelected] = React.useState<string | string[]>(
    value || defaultValue || (multiple ? [] : "")
  )
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  const searchRef = React.useRef<HTMLInputElement>(null)
  const listRef = React.useRef<HTMLDivElement>(null)
  const id = React.useId()

  const controlled = value !== undefined
  const currentValue = controlled ? value : selected

  const filteredOptions = options.filter((opt) =>
    opt.label.toLowerCase().includes(search.toLowerCase())
  )

  const handleSelect = (optionValue: string) => {
    let newValue: string | string[]
    if (multiple) {
      const current = (currentValue as string[]) || []
      newValue = current.includes(optionValue)
        ? current.filter((v) => v !== optionValue)
        : [...current, optionValue]
    } else {
      newValue = optionValue
      setOpen(false)
    }
    if (!controlled) setSelected(newValue)
    onValueChange?.(newValue)
    setSearch("")
  }

  const handleRemove = (optionValue: string, e: React.MouseEvent) => {
    e.stopPropagation()
    const current = (currentValue as string[]) || []
    const newValue = current.filter((v) => v !== optionValue)
    if (!controlled) setSelected(newValue)
    onValueChange?.(newValue)
  }

  const getDisplayText = () => {
    if (multiple) {
      const selectedValues = (currentValue as string[]) || []
      if (selectedValues.length === 0) return placeholder
      return `${selectedValues.length} selected`
    }
    const found = options.find((o) => o.value === currentValue)
    return found?.label || placeholder
  }

  React.useEffect(() => {
    if (open && searchable) {
      searchRef.current?.focus()
    }
  }, [open, searchable])

  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node) &&
        listRef.current &&
        !listRef.current.contains(e.target as Node)
      ) {
        setOpen(false)
        setSearch("")
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <div className={cn("w-full space-y-1.5", className)}>
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-text-primary">
          {label}
        </label>
      )}
      <div className="relative">
        <button
          ref={triggerRef}
          id={id}
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-invalid={!!error}
          disabled={disabled}
          onClick={() => setOpen(!open)}
          className={cn(
            "flex h-10 w-full items-center justify-between rounded-lg border bg-white px-3 py-2 text-sm transition-colors",
            "hover:border-gray-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric focus-visible:ring-offset-1",
            error ? "border-error focus-visible:ring-error/30" : "border-gray-200",
            disabled && "opacity-50 cursor-not-allowed"
          )}
        >
          <div className="flex items-center gap-2 truncate">
            {multiple && Array.isArray(currentValue) && currentValue.length > 0 ? (
              <div className="flex gap-1 flex-wrap">
                {currentValue.map((v) => {
                  const opt = options.find((o) => o.value === v)
                  return (
                    <span
                      key={v}
                      className="inline-flex items-center gap-1 rounded-md bg-surface px-2 py-0.5 text-xs"
                    >
                      {opt?.label}
                      <button
                        type="button"
                        onClick={(e) => handleRemove(v, e)}
                        className="rounded hover:bg-gray-200"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  )
                })}
              </div>
            ) : (
              <span className={cn(!currentValue || (Array.isArray(currentValue) && currentValue.length === 0) ? "text-text-muted" : "")}>
                {getDisplayText()}
              </span>
            )}
          </div>
          <ChevronDown className={cn("h-4 w-4 text-text-muted transition-transform", open && "rotate-180")} />
        </button>

        <AnimatePresence>
          {open && (
            <div
              ref={listRef}
              className="absolute z-50 mt-1 w-full rounded-xl border border-gray-200 bg-white shadow-lg overflow-hidden"
            >
              {searchable && (
                <div className="border-b border-gray-100 p-2">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
                    <input
                      ref={searchRef}
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search..."
                      className="h-8 w-full rounded-md bg-surface pl-8 pr-3 text-sm focus:outline-none focus:ring-1 focus:ring-electric"
                    />
                  </div>
                </div>
              )}
              <div
                role="listbox"
                aria-multiselectable={multiple}
                className="max-h-60 overflow-auto p-1"
              >
                {filteredOptions.length === 0 ? (
                  <div className="py-6 text-center text-sm text-text-muted">No options found</div>
                ) : (
                  filteredOptions.map((option) => {
                    const isSelected = multiple
                      ? (currentValue as string[])?.includes(option.value)
                      : currentValue === option.value
                    return (
                      <button
                        key={option.value}
                        role="option"
                        aria-selected={isSelected}
                        disabled={option.disabled}
                        onClick={() => handleSelect(option.value)}
                        className={cn(
                          "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors text-left cursor-pointer",
                          isSelected
                            ? "bg-electric/10 text-electric"
                            : "text-text-primary hover:bg-surface",
                          option.disabled && "opacity-50 cursor-not-allowed"
                        )}
                      >
                        {option.icon}
                        <span className="flex-1">{option.label}</span>
                        {isSelected && <Check className="h-4 w-4 shrink-0" />}
                      </button>
                    )
                  })
                )}
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>
      {error && <p className="text-xs text-error" role="alert">{error}</p>}
    </div>
  )
}

export { Select }
