import { useEffect, useRef, type RefObject } from 'react';

/** Open modals, innermost last. Only the innermost one answers Escape and Tab. */
const stack: HTMLElement[] = [];

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** The modifier key the shortcut hints should name. */
export const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad|iPod/.test(navigator.platform);
export const MOD_KEY = isMac ? '⌘' : 'Ctrl';

/** True while a modal (the search palette, the mobile drawer) is open, so page shortcuts stand down. */
export const modalOpen = () => stack.length > 0;

/**
 * Makes the element a modal while `open`: everything else in the app root is inert, Tab wraps
 * inside it, Escape (anywhere on the page) calls `onClose`, and focus returns on close to whatever
 * had it before. Focus moves to the first focusable element unless something inside already has it.
 * The modal must render as a direct child of `#root`.
 */
export function useModal(ref: RefObject<HTMLElement>, open: boolean, onClose: () => void) {
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    const el = ref.current;
    if (!open || !el) return;
    const opener = document.activeElement as HTMLElement | null;
    stack.push(el);

    // Inert the rest of the app, remembering what was already inert (an outer modal's doing).
    const others = Array.from(document.getElementById('root')?.children ?? []).filter(
      (c): c is HTMLElement => c instanceof HTMLElement && !c.contains(el),
    );
    const was = others.map((c) => c.inert);
    others.forEach((c) => (c.inert = true));

    if (!el.contains(document.activeElement)) el.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (stack[stack.length - 1] !== el) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        close.current();
      } else if (e.key === 'Tab') {
        const items = Array.from(el.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((n) => n.offsetParent !== null);
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        const at = document.activeElement;
        if (e.shiftKey && (at === first || !el.contains(at))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (at === last || !el.contains(at))) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);

    return () => {
      document.removeEventListener('keydown', onKey);
      stack.splice(stack.indexOf(el), 1);
      others.forEach((c, i) => (c.inert = was[i]));
      if (opener?.isConnected) opener.focus();
    };
  }, [ref, open]);
}
