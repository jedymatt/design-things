import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type { ReactNode } from "react";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  actions: ReactNode;
};

/**
 * A modal on Base UI's Dialog: focus stays inside, Escape closes it, the page doesn't scroll.
 * A click outside doesn't close it, so it's read before it goes. The portal carries the theme,
 * since it renders outside the page's `.vp` root.
 */
export function Dialog({ open, onClose, title, children, actions }: DialogProps) {
  return (
    <BaseDialog.Root
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
      disablePointerDismissal
    >
      <BaseDialog.Portal className="vp font-sans text-body text-ink">
        <BaseDialog.Backdrop className="fixed inset-0 bg-ink/50" />
        <BaseDialog.Popup className="fixed top-1/2 left-1/2 w-[min(100%-2rem,28rem)] -translate-1/2 overflow-y-auto rounded-panel bg-ground p-6 max-h-[calc(100dvh-2rem)]">
          <BaseDialog.Title className="text-subhead">{title}</BaseDialog.Title>
          <BaseDialog.Description render={<div />} className="mt-3">
            {children}
          </BaseDialog.Description>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">{actions}</div>
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}
