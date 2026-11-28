import {
  Children,
  isValidElement,
  useCallback,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { OptionHTMLAttributes, ReactNode } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown } from "lucide-react";

type Option = { value: string; label: string; disabled: boolean };

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  return "";
}

export default function Select({
  label,
  value,
  onValueChange,
  children,
  disabled = false,
  className = "",
  renderIcon,
}: {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  children: ReactNode;
  disabled?: boolean;
  className?: string;
  renderIcon?: (value: string) => ReactNode;
}) {
  const options = useMemo(
    () =>
      Children.toArray(children).flatMap((child): Option[] => {
        if (!isValidElement<OptionHTMLAttributes<HTMLOptionElement>>(child))
          return [];
        if (child.type !== "option") return [];
        const optionLabel = child.props.label ?? textOf(child.props.children);
        return [
          {
            value: String(child.props.value ?? optionLabel),
            label: optionLabel,
            disabled: !!child.props.disabled,
          },
        ];
      }),
    [children],
  );
  const selectedIndex = options.findIndex((option) => option.value === value);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [position, setPosition] = useState({
    left: 0,
    top: 0,
    width: 0,
    maxHeight: 280,
    above: false,
  });
  const id = useId().replaceAll(":", "");
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const typeahead = useRef({ text: "", at: 0 });

  const placeMenu = useCallback(() => {
    const rect = triggerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const width = Math.min(window.innerWidth - 24, Math.max(rect.width, 220));
    const below = window.innerHeight - rect.bottom - 12;
    const above = rect.top - 12;
    const useAbove = below < 180 && above > below;
    const maxHeight = Math.min(320, Math.max(80, useAbove ? above : below));
    setPosition({
      left: Math.max(12, Math.min(rect.left, window.innerWidth - width - 12)),
      top: useAbove ? rect.top - 4 : rect.bottom + 4,
      above: useAbove,
      width,
      maxHeight,
    });
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    placeMenu();
    const closeOutside = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        !triggerRef.current?.contains(target) &&
        !menuRef.current?.contains(target)
      )
        setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    window.addEventListener("resize", placeMenu);
    window.addEventListener("scroll", placeMenu, true);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      window.removeEventListener("resize", placeMenu);
      window.removeEventListener("scroll", placeMenu, true);
    };
  }, [open, placeMenu]);

  useLayoutEffect(() => {
    const menu = menuRef.current;
    const option = menu?.querySelector<HTMLElement>(
      `#${id}-option-${activeIndex}`,
    );
    if (!open || !menu || !option) return;
    const top =
      option.getBoundingClientRect().top -
      menu.getBoundingClientRect().top +
      menu.scrollTop;
    if (top < menu.scrollTop) menu.scrollTop = top;
    else if (top + option.offsetHeight > menu.scrollTop + menu.clientHeight)
      menu.scrollTop = top + option.offsetHeight - menu.clientHeight;
  }, [activeIndex, id, open, position.top, position.maxHeight]);

  const openMenu = () => {
    setActiveIndex(
      selectedIndex >= 0 && !options[selectedIndex].disabled
        ? selectedIndex
        : Math.max(
            0,
            options.findIndex((option) => !option.disabled),
          ),
    );
    setOpen(true);
  };
  const choose = (index: number) => {
    const option = options[index];
    if (!option || option.disabled) return;
    onValueChange(option.value);
    setOpen(false);
    triggerRef.current?.focus();
  };
  const move = (direction: number) => {
    let index = activeIndex;
    for (let count = 0; count < options.length; count++) {
      index = (index + direction + options.length) % options.length;
      if (!options[index].disabled) {
        setActiveIndex(index);
        return;
      }
    }
  };
  return (
    <span className={`custom-select ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        className="select-trigger"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? `${id}-listbox` : undefined}
        aria-activedescendant={open ? `${id}-option-${activeIndex}` : undefined}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            event.preventDefault();
            setOpen(false);
          } else if (event.key === "Tab") {
            setOpen(false);
          } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            if (!open) openMenu();
            else move(event.key === "ArrowDown" ? 1 : -1);
          } else if (event.key === "Home" || event.key === "End") {
            event.preventDefault();
            if (!open) openMenu();
            const index =
              event.key === "Home"
                ? options.findIndex((option) => !option.disabled)
                : options.reduce(
                    (last, option, i) => (option.disabled ? last : i),
                    -1,
                  );
            if (index >= 0) setActiveIndex(index);
          } else if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            if (open) choose(activeIndex);
            else openMenu();
          } else if (
            event.key.length === 1 &&
            !event.altKey &&
            !event.ctrlKey &&
            !event.metaKey
          ) {
            const now = Date.now();
            const next =
              now - typeahead.current.at < 700
                ? typeahead.current.text + event.key.toLocaleLowerCase()
                : event.key.toLocaleLowerCase();
            typeahead.current = { text: next, at: now };
            const index = options.findIndex(
              (option) =>
                !option.disabled &&
                option.label.toLocaleLowerCase().startsWith(next),
            );
            if (index >= 0) {
              event.preventDefault();
              if (!open) openMenu();
              setActiveIndex(index);
            }
          }
        }}
      >
        {renderIcon && selectedIndex >= 0 && (
          <span className="select-icon" aria-hidden="true">
            {renderIcon(value)}
          </span>
        )}
        <span className="select-value">
          {selectedIndex >= 0 ? options[selectedIndex].label : "Choose…"}
        </span>
        <ChevronDown size={16} aria-hidden="true" />
      </button>
      {open &&
        createPortal(
          <div
            ref={menuRef}
            id={`${id}-listbox`}
            role="listbox"
            aria-label={label}
            // Options use aria-activedescendant; keep DOM focus on the combobox.
            onMouseDown={(event) => event.preventDefault()}
            className={`select-menu${triggerRef.current?.closest(".larger-text") ? " large" : ""}`}
            style={{
              left: position.left,
              top: position.top,
              width: position.width,
              maxHeight: position.maxHeight,
              // Keep placement separate from the select-in transform animation.
              translate: position.above ? "0 -100%" : undefined,
            }}
          >
            {options.map((option, index) => (
              <div
                key={`${option.value}-${index}`}
                id={`${id}-option-${index}`}
                role="option"
                aria-selected={value === option.value}
                aria-disabled={option.disabled || undefined}
                className={`select-option${activeIndex === index ? " is-active" : ""}${value === option.value ? " is-selected" : ""}${option.disabled ? " is-disabled" : ""}`}
                onPointerMove={(event) => {
                  if (event.pointerType === "mouse" && !option.disabled)
                    setActiveIndex(index);
                }}
                onClick={() => choose(index)}
              >
                <span className="select-option-label">
                  {renderIcon && (
                    <span className="select-icon" aria-hidden="true">
                      {renderIcon(option.value)}
                    </span>
                  )}
                  <span>{option.label}</span>
                </span>
                {value === option.value && (
                  <Check size={15} aria-hidden="true" />
                )}
              </div>
            ))}
          </div>,
          triggerRef.current?.closest("dialog") ??
            triggerRef.current?.closest("main") ??
            document.body,
        )}
    </span>
  );
}
