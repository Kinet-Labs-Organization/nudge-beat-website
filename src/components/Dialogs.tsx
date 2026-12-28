import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';

/** A pop-up window. Closes on Escape, the close button or a click outside. */
export function Modal({ titleId, onClose, wide, children }: { titleId: string; onClose: () => void; wide?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      className={wide ? 'wide' : undefined}
      aria-labelledby={titleId}
      onClose={onClose}
      onPointerDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="dialog-body">
        <button className="dialog-close" onClick={onClose} aria-label="Close">×</button>
        {children}
      </div>
    </dialog>
  );
}
