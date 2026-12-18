import React, { useEffect, useId, useState, useRef } from 'react';
import { RotateCw, X } from 'lucide-react';
import type { CardLocale } from '../data/card-locales';
import type { UiLocale } from '../data/ui-locales';
import type { CardConfig } from '../utils/cardState';
import { CardRenderer, type CardLayoutVariant, type CardSide } from './CardRenderer';

interface CardPreviewDialogProps {
  open: boolean;
  onClose: () => void;
  ui: UiLocale;
  config: CardConfig;
  targetLocale: CardLocale;
  refLocale?: CardLocale;
  variant: CardLayoutVariant;
  side: CardSide;
  onSideChange: (side: CardSide) => void;
  formatLabel: string;
  dimensions: string;
  brandName?: string;
}

export function CardPreviewDialog({
  open,
  onClose,
  ui,
  config,
  targetLocale,
  refLocale,
  variant,
  side,
  onSideChange,
  formatLabel,
  dimensions,
  brandName = 'MyAllergyCard',
}: CardPreviewDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();
  const [scale, setScale] = useState(1);

  const cardDims =
    variant === 'wallet'
      ? { width: 514, height: 324 }
      : variant === 'a6'
      ? { width: 525, height: 740 }
      : { width: 450, height: 800 };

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

  useEffect(() => {
    if (!open) return;
    const updateScale = () => {
      const availW = Math.max(200, window.innerWidth - 40);
      const availH = Math.max(200, window.innerHeight - 116);
      setScale(Math.min(2.6, availW / cardDims.width, availH / cardDims.height));
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [open, cardDims.width, cardDims.height]);

  const closedByProps = { closedby: 'any' } as Record<string, string>;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="card-fullscreen-dialog m-auto p-0"
      {...closedByProps}
    >
      {open && (
        <>
          <div className="flex w-full items-center justify-between gap-3 rounded-xl bg-zinc-900/85 px-3.5 py-2 text-white shadow-lg ring-1 ring-white/15">
            <h1 id={titleId} className="truncate text-sm font-semibold text-white">
              {formatLabel} • {dimensions}
            </h1>

            <div className="flex shrink-0 items-center gap-2">
              {variant !== 'phone' && (
                <div className="inline-flex items-center gap-0.5 rounded-lg bg-white/10 p-0.5">
                  <button
                    type="button"
                    onClick={() => onSideChange('front')}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                      side === 'front'
                        ? 'bg-white text-zinc-900'
                        : 'text-zinc-200 hover:text-white'
                    }`}
                  >
                    {ui.builder.previewSides.front}
                  </button>
                  <button
                    type="button"
                    onClick={() => onSideChange('back')}
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                      side === 'back'
                        ? 'bg-white text-zinc-900'
                        : 'text-zinc-200 hover:text-white'
                    }`}
                  >
                    <RotateCw size={11} aria-hidden="true" />
                    {ui.builder.previewSides.back}
                  </button>
                </div>
              )}

              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
                aria-label={ui.builder.previewFullscreenClose}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-white/20"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            className="rounded-xl shadow-2xl"
            style={{
              width: `${Math.ceil(cardDims.width * scale) + 2}px`,
              height: `${Math.ceil(cardDims.height * scale) + 2}px`,
              padding: '1px',
            }}
          >
            <div
              style={{
                width: `${cardDims.width}px`,
                height: `${cardDims.height}px`,
                transform: `scale(${scale})`,
                transformOrigin: 'top left',
              }}
            >
              <CardRenderer
                config={config}
                targetLocale={targetLocale}
                refLocale={refLocale}
                variant={variant}
                side={variant === 'phone' ? 'front' : side}
                brandName={brandName}
              />
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
