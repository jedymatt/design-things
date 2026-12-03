import { useState } from "react";
import { Dialog } from "./Dialog.tsx";

export const DISCLAIMER_STORAGE_KEY = "vp-disclaimer-ack";

const REAL_SITE = "https://www.pagibigfundservices.com/virtualpagibig/";

// Storage can throw (private browsing, storage disabled). Unreadable means "show it again".
function isAcknowledged(): boolean {
  try {
    return sessionStorage.getItem(DISCLAIMER_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function rememberAcknowledged() {
  try {
    sessionStorage.setItem(DISCLAIMER_STORAGE_KEY, "1");
  } catch {
    // Nothing to do: it shows again next visit.
  }
}

/** Tells every visitor this is not the real government site. Never remove it. */
export function Disclaimer() {
  const [open, setOpen] = useState(() => !isAcknowledged());

  // Any close counts, including Escape.
  const acknowledge = () => {
    rememberAcknowledged();
    setOpen(false);
  };

  return (
    <Dialog
      open={open}
      onClose={acknowledge}
      title="This is not the official Virtual Pag-IBIG"
      actions={
        <>
          <button
            type="button"
            onClick={acknowledge}
            className="inline-flex h-12 items-center justify-center rounded-control bg-action px-6 font-medium text-on-action hover:bg-action-hover"
          >
            I understand
          </button>
          <a href={REAL_SITE} className="font-medium text-action underline underline-offset-3">
            Go to the real Virtual Pag-IBIG
          </a>
        </>
      }
    >
      <p>
        This is a hobby redesign concept made by an independent designer. It is not a government
        website and is not connected to Pag-IBIG Fund. Nothing you type here is sent anywhere.
      </p>
    </Dialog>
  );
}
