"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent as KeyEvt } from "react";

export type SelectOption = {
  value: string;
  label: string;
  color?: string;
};

export function SelectMenu({
  id,
  label,
  value,
  options,
  onChange,
  disabled = false,
}: {
  id?: string;
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  disabled?: boolean;
}) {
  const reactId = useId();
  const buttonId = id ?? reactId;
  const listId = `${buttonId}-list`;
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [open, setOpen] = useState(false);
  const [dropUp, setDropUp] = useState(false);
  const [active, setActive] = useState(0);
  const selected = options.find((option) => option.value === value) ?? options[0];

  useEffect(() => {
    if (disabled) setOpen(false);
  }, [disabled]);

  useEffect(() => {
    if (!open) return;
    function onPointer(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (open) optionRefs.current[active]?.focus();
  }, [open, active]);

  function openMenu(nextActive?: number) {
    const rect = buttonRef.current?.getBoundingClientRect();
    setDropUp(rect ? window.innerHeight - rect.bottom < 220 : false);
    const index = options.findIndex((option) => option.value === value);
    setActive(nextActive ?? (index >= 0 ? index : 0));
    setOpen(true);
  }

  function choose(next: string) {
    onChange(next);
    setOpen(false);
    buttonRef.current?.focus();
  }

  function onButtonKey(event: KeyEvt<HTMLButtonElement>) {
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openMenu();
    }
  }

  function onOptionKey(event: KeyEvt<HTMLButtonElement>, index: number) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((index + 1) % options.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index - 1 + options.length) % options.length);
    } else if (event.key === "Home") {
      event.preventDefault();
      setActive(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActive(options.length - 1);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      choose(options[index].value);
    }
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        id={buttonId}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={selected ? `${label}: ${selected.label}` : label}
        disabled={disabled}
        className="flex h-11 w-full items-center justify-between gap-3 rounded-xl border border-white/15 bg-black/30 px-3.5 text-start text-sm font-semibold text-ink outline-none transition hover:border-white/30 focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/40 disabled:cursor-not-allowed disabled:opacity-60"
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={onButtonKey}
      >
        <span className="flex min-w-0 items-center gap-2">
          {selected?.color ? <span aria-hidden className="size-2 shrink-0 rounded-full" style={{ background: selected.color }} /> : null}
          <span className="truncate">{selected?.label}</span>
        </span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden className={`shrink-0 text-white/70 transition ${open ? "rotate-180" : ""}`}>
          <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open ? (
        <ul
          id={listId}
          role="listbox"
          aria-label={label}
          className={`absolute z-40 w-full overflow-hidden rounded-xl border border-white/15 bg-[#121a22] p-1 shadow-[0_16px_40px_rgba(0,0,0,0.45)] ${dropUp ? "bottom-[calc(100%+0.4rem)]" : "top-[calc(100%+0.4rem)]"}`}
        >
          {options.map((option, index) => {
            const isSelected = option.value === value;
            return (
              <li key={option.value} role="presentation">
                <button
                  ref={(node) => {
                    optionRefs.current[index] = node;
                  }}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={`flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-start text-sm font-semibold outline-none ${index === active ? "bg-white/10 text-white" : "text-ink"}`}
                  onMouseEnter={() => setActive(index)}
                  onKeyDown={(event) => onOptionKey(event, index)}
                  onClick={() => choose(option.value)}
                >
                  {option.color ? <span aria-hidden className="size-2 shrink-0 rounded-full" style={{ background: option.color }} /> : null}
                  <span className="min-w-0 flex-1 truncate">{option.label}</span>
                  {isSelected ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden className="text-brand">
                      <path d="m5 12.5 4.2 4.2L19 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
