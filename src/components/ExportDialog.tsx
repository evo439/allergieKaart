import React, { useEffect, useRef, useState } from 'react';
import { Download, FileText, Image as ImageIcon, Printer, ShieldCheck, X, Loader2, AlertCircle } from 'lucide-react';
import type { UiLocale } from '../data/ui-locales';

export type ExportActionType = 'wallet' | 'a6' | 'phone' | 'print';

interface ExportDialogProps {
  open: boolean;
  onClose: () => void;
  ui: UiLocale;
  onExportAction: (type: ExportActionType) => Promise<void>;
}

export function ExportDialog({ open, onClose, ui, onExportAction }: ExportDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [busyAction, setBusyAction] = useState<ExportActionType | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      setErrorMsg(null);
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
      onClose();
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
  }, [onClose]);

  const handleSelect = async (type: ExportActionType) => {
    if (busyAction) return;
    setErrorMsg(null);
    setBusyAction(type);
    try {
      await onExportAction(type);
      dialogRef.current?.close();
    } catch {
      setErrorMsg(ui.builder.exportError);
    } finally {
      setBusyAction(null);
    }
  };

  const closedByProps = { closedby: 'any' } as Record<string, string>;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="export-dialog-title"
      className="m-auto w-full max-w-lg rounded-2xl bg-white p-0 shadow-2xl open:block"
      {...closedByProps}
    >
      <div className="relative rounded-2xl bg-white p-6 sm:p-7">
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label={ui.builder.exportClose}
          className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200 hover:text-slate-900"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="mb-5 text-center">
          <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#eef5f2] text-[#1b4d3e]">
            <ShieldCheck size={26} aria-hidden="true" />
          </div>
          <h1
            id="export-dialog-title"
            className="font-display text-xl font-bold text-[#18181b] sm:text-2xl"
          >
            {ui.builder.exportModalTitle}
          </h1>
          <p className="mt-1 text-sm text-[#57534e]">{ui.builder.exportModalSubtitle}</p>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="mb-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-800"
          >
            <AlertCircle size={16} aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="flex flex-col gap-3">
          <button
            type="button"
            disabled={busyAction !== null}
            onClick={() => handleSelect('wallet')}
            className="flex items-center justify-between gap-3 rounded-xl border-2 border-[#1b4d3e] bg-[#eef5f2]/60 px-4 py-3.5 text-left transition hover:bg-[#eef5f2] disabled:opacity-60"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1b4d3e] text-white">
                {busyAction === 'wallet' ? (
                  <Loader2 size={20} className="animate-spin motion-reduce:animate-none" aria-hidden="true" />
                ) : (
                  <FileText size={20} aria-hidden="true" />
                )}
              </div>
              <div>
                <div className="text-[15px] font-semibold text-[#18181b]">
                  {ui.builder.exportOptions.walletPdfTitle}
                </div>
                <div className="text-[13px] text-[#57534e]">
                  {busyAction === 'wallet'
                    ? ui.builder.exportWorking
                    : ui.builder.exportOptions.walletPdfDesc}
                </div>
              </div>
            </div>
            <Download size={18} className="shrink-0 text-[#1b4d3e]" aria-hidden="true" />
          </button>

          <button
            type="button"
            disabled={busyAction !== null}
            onClick={() => handleSelect('a6')}
            className="flex items-center justify-between gap-3 rounded-xl border border-[#e7e5e0] bg-white px-4 py-3.5 text-left transition hover:border-[#1b4d3e] hover:bg-[#faf9f6] disabled:opacity-60"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#f3f1ec] text-[#18181b]">
                {busyAction === 'a6' ? (
                  <Loader2 size={20} className="animate-spin motion-reduce:animate-none" aria-hidden="true" />
                ) : (
                  <FileText size={20} aria-hidden="true" />
                )}
              </div>
              <div>
                <div className="text-[15px] font-semibold text-[#18181b]">
                  {ui.builder.exportOptions.a6PdfTitle}
                </div>
                <div className="text-[13px] text-[#57534e]">
                  {busyAction === 'a6'
                    ? ui.builder.exportWorking
                    : ui.builder.exportOptions.a6PdfDesc}
                </div>
              </div>
            </div>
            <Download size={18} className="shrink-0 text-[#57534e]" aria-hidden="true" />
          </button>

          <button
            type="button"
            disabled={busyAction !== null}
            onClick={() => handleSelect('phone')}
            className="flex items-center justify-between gap-3 rounded-xl border border-[#e7e5e0] bg-white px-4 py-3.5 text-left transition hover:border-[#1b4d3e] hover:bg-[#faf9f6] disabled:opacity-60"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#f3f1ec] text-[#18181b]">
                {busyAction === 'phone' ? (
                  <Loader2 size={20} className="animate-spin motion-reduce:animate-none" aria-hidden="true" />
                ) : (
                  <ImageIcon size={20} aria-hidden="true" />
                )}
              </div>
              <div>
                <div className="text-[15px] font-semibold text-[#18181b]">
                  {ui.builder.exportOptions.phonePngTitle}
                </div>
                <div className="text-[13px] text-[#57534e]">
                  {busyAction === 'phone'
                    ? ui.builder.exportWorking
                    : ui.builder.exportOptions.phonePngDesc}
                </div>
              </div>
            </div>
            <Download size={18} className="shrink-0 text-[#57534e]" aria-hidden="true" />
          </button>

          <button
            type="button"
            disabled={busyAction !== null}
            onClick={() => handleSelect('print')}
            className="flex items-center justify-between gap-3 rounded-xl border border-[#e7e5e0] bg-white px-4 py-3.5 text-left transition hover:border-[#1b4d3e] hover:bg-[#faf9f6] disabled:opacity-60"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#f3f1ec] text-[#18181b]">
                <Printer size={20} aria-hidden="true" />
              </div>
              <div>
                <div className="text-[15px] font-semibold text-[#18181b]">
                  {ui.builder.exportOptions.directPrintTitle}
                </div>
                <div className="text-[13px] text-[#57534e]">
                  {ui.builder.exportOptions.directPrintDesc}
                </div>
              </div>
            </div>
            <Printer size={18} className="shrink-0 text-[#57534e]" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-5 text-center text-[13px] font-medium text-[#78716c]">
          {ui.builder.exportFreeNote}
        </p>
      </div>
    </dialog>
  );
}
