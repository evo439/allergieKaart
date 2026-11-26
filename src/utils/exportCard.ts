import { ensureCardFontsReady } from './fontLoader';

async function waitForPaint(): Promise<void> {
  await new Promise<void>((resolve) =>
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
  );
}

async function captureElementToPng(
  element: HTMLElement,
  width: number,
  height: number
): Promise<string> {
  const { toPng } = await import('html-to-image');
  const target = (element.firstElementChild as HTMLElement | null) || element;
  const baseOptions = {
    pixelRatio: 3,
    width,
    height,
    cacheBust: true,
    style: {
      margin: '0',
      transform: 'none',
    },
  };

  try {
    return await toPng(target, baseOptions);
  } catch {
    // Fallback if external stylesheet rules throw SecurityError in strict CORS browsers
    return await toPng(target, { ...baseOptions, skipFonts: true });
  }
}

function triggerDownload(dataUrl: string, filename: string): void {
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  link.click();
}

export async function downloadWalletPDF(
  frontEl: HTMLElement,
  backEl: HTMLElement,
  langCodes: string[],
  filename = 'myallergycard-wallet.pdf'
): Promise<void> {
  await ensureCardFontsReady(langCodes);
  await waitForPaint();

  const [frontPng, backPng, { jsPDF }] = await Promise.all([
    captureElementToPng(frontEl, 514, 324),
    captureElementToPng(backEl, 514, 324),
    import('jspdf'),
  ]);

  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = 210;

  // Header instructions (pure ASCII for built-in PDF Helvetica)
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(14);
  pdf.setTextColor(24, 24, 27);
  pdf.text('MyAllergyCard.org — Wallet Allergy Card (85.6 x 54 mm)', pageWidth / 2, 14, {
    align: 'center',
  });

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);
  pdf.setTextColor(87, 83, 78);
  pdf.text(
    'Print at 100% scale. Cut along the outer dashed border, fold down the center line, and laminate.',
    pageWidth / 2,
    20,
    { align: 'center' }
  );

  // Two wallet card pairs per A4 sheet (true ISO credit-card size: 85.6 x 54 mm each side)
  const cardW = 85.6;
  const cardH = 54.0;
  const pairW = cardW * 2; // 171.2 mm
  const startX = (pageWidth - pairW) / 2; // 19.4 mm
  const rowYPositions = [32, 108];

  for (const y of rowYPositions) {
    pdf.addImage(frontPng, 'PNG', startX, y, cardW, cardH);
    pdf.addImage(backPng, 'PNG', startX + cardW, y, cardW, cardH);

    // Outer dashed cut border
    pdf.setDrawColor(120, 113, 108);
    pdf.setLineWidth(0.35);
    pdf.setLineDashPattern([2, 2], 0);
    pdf.rect(startX, y, pairW, cardH);

    // Center fold dashed line
    pdf.setDrawColor(27, 77, 62);
    pdf.setLineWidth(0.4);
    pdf.line(startX + cardW, y - 3, startX + cardW, y + cardH + 3);

    // Small fold label
    pdf.setLineDashPattern([], 0);
    pdf.setFontSize(7);
    pdf.setTextColor(27, 77, 62);
    pdf.text('FOLD', startX + cardW, y - 4.5, { align: 'center' });
  }

  pdf.setFontSize(8);
  pdf.setTextColor(120, 113, 108);
  pdf.text(
    'Generated free at MyAllergyCard.org — Keep one copy in your wallet and one spare in your bag.',
    pageWidth / 2,
    182,
    { align: 'center' }
  );

  pdf.save(filename);
}

export async function downloadA6PDF(
  frontEl: HTMLElement,
  backEl: HTMLElement,
  langCodes: string[],
  filename = 'myallergycard-a6-kitchen.pdf'
): Promise<void> {
  await ensureCardFontsReady(langCodes);
  await waitForPaint();

  const [frontPng, backPng, { jsPDF }] = await Promise.all([
    captureElementToPng(frontEl, 525, 740),
    captureElementToPng(backEl, 525, 740),
    import('jspdf'),
  ]);

  const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const pageWidth = 297;

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(13);
  pdf.setTextColor(24, 24, 27);
  pdf.text('MyAllergyCard.org — A6 Chef Kitchen Card (105 x 148 mm)', pageWidth / 2, 13, {
    align: 'center',
  });

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);
  pdf.setTextColor(87, 83, 78);
  pdf.text(
    'Print at 100% scale on A4 Landscape. Cut outer border and fold along center seam.',
    pageWidth / 2,
    19,
    { align: 'center' }
  );

  const cardW = 105;
  const cardH = 148;
  const startX = (pageWidth - cardW * 2) / 2; // 43.5 mm
  const startY = 30;

  pdf.addImage(frontPng, 'PNG', startX, startY, cardW, cardH);
  pdf.addImage(backPng, 'PNG', startX + cardW, startY, cardW, cardH);

  pdf.setDrawColor(120, 113, 108);
  pdf.setLineWidth(0.35);
  pdf.setLineDashPattern([2.5, 2], 0);
  pdf.rect(startX, startY, cardW * 2, cardH);

  pdf.setDrawColor(27, 77, 62);
  pdf.setLineWidth(0.45);
  pdf.line(startX + cardW, startY - 4, startX + cardW, startY + cardH + 4);

  pdf.setLineDashPattern([], 0);
  pdf.setFontSize(7.5);
  pdf.setTextColor(27, 77, 62);
  pdf.text('FOLD HERE', startX + cardW, startY - 5.5, { align: 'center' });

  pdf.save(filename);
}

export async function downloadPhonePNG(
  phoneEl: HTMLElement,
  langCodes: string[],
  filename = 'myallergycard-phone.png'
): Promise<void> {
  await ensureCardFontsReady(langCodes);
  await waitForPaint();
  const dataUrl = await captureElementToPng(phoneEl, 450, 800);
  triggerDownload(dataUrl, filename);
}

export function printCardDirectly(): void {
  window.print();
}
