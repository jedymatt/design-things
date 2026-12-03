import { type ReactNode, useEffect, useId, useRef } from "react";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  actions: ReactNode;
};

/** A modal on the native <dialog>: focus stays inside it and Escape closes it. */
export function Dialog({ open, onClose, title, children, actions }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const bodyId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    // Guarded: showModal() on an already-open dialog throws (StrictMode mounts twice).
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={bodyId}
      onClose={onClose}
      className="m-auto w-[min(100%_-_2rem,28rem)] rounded-panel bg-ground p-6 text-ink backdrop:bg-ink/50"
    >
      <h2 id={titleId} className="text-subhead">
        {title}
      </h2>
      <div id={bodyId} className="mt-3">
        {children}
      </div>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">{actions}</div>
    </dialog>
  );
}
