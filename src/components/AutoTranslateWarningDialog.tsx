import { useEffect, useId, useRef } from 'react';
import { AlertTriangle, Languages, X } from 'lucide-react';
import type { UiLocale } from '../data/ui-locales';

interface AutoTranslateWarningDialogProps {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
  ui: UiLocale;
}

export function AutoTranslateWarningDialog({
  open,
  onCancel,
  onConfirm,
  ui,
}: AutoTranslateWarningDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Native closedby="any" Safari fallback (per light-dismiss-a-dialog & dialog guides)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onCancel();
    };
    dialog.addEventListener('close', handleClose);

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      return () => {
        dialog.removeEventListener('close', handleClose);
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
    };
  }, [onCancel]);

  const closedByProps = { closedby: 'any' } as Record<string, string>;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="m-auto w-full max-w-md rounded-2xl bg-white p-0 shadow-2xl open:block"
      {...closedByProps}
    >
      <div className="relative rounded-2xl bg-white p-6">
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label={ui.builder.autoTranslateCancel}
          className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-stone-100 text-stone-600 transition hover:bg-stone-200 hover:text-stone-900"
        >
          <X size={16} aria-hidden="true" />
        </button>

        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-700">
            <AlertTriangle size={22} aria-hidden="true" />
          </div>
          <h1 id={titleId} className="font-display text-lg font-bold text-[#18181b]">
            {ui.builder.autoTranslateWarningTitle}
          </h1>
        </div>

        <p className="text-[15px] leading-relaxed text-[#57534e]">
          {ui.builder.autoTranslateWarningBody}
        </p>

        <p className="mt-3 rounded-xl border border-[#e7e5e0] bg-[#faf9f6] px-3.5 py-2.5 text-[13px] leading-relaxed text-[#57534e]">
          {ui.builder.autoTranslateLangNote}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
          <button
            type="button"
            autoFocus
            onClick={() => dialogRef.current?.close()}
            className="rounded-xl border border-[#e7e5e0] bg-[#faf9f6] px-4 py-2.5 text-sm font-semibold text-[#18181b] transition hover:bg-[#f3f1ec]"
          >
            {ui.builder.autoTranslateCancel}
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              dialogRef.current?.close();
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1b4d3e] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#143b2f]"
          >
            <Languages size={15} aria-hidden="true" />
            {ui.builder.autoTranslateConfirm}
          </button>
        </div>
      </div>
    </dialog>
  );
}
