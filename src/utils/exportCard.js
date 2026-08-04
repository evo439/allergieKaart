import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

/**
 * Exports the dual-sided printable card as a high-resolution 300 DPI PNG
 */
export async function downloadCardAsPNG(elementId = 'printable-allergy-card-export', filename = 'allergiekaart_trustbite.png') {
  const element = document.getElementById(elementId);
  if (!element) return;

  try {
    const canvas = await html2canvas(element, {
      scale: 3, // High-res 300 DPI
      useCORS: true,
      backgroundColor: '#ffffff',
      logging: false
    });

    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png', 1.0);
    link.click();
  } catch (err) {
    console.error('Error generating PNG:', err);
    alert('Kon afbeelding niet genereren. Probeer het opnieuw.');
  }
}

/**
 * Exports the dual-sided printable card onto a clean A4 PDF document (85.6mm x 53.98mm credit card format)
 * Auto-scales proportionally to fit 100% of the card sheet on a single A4 page without clipping.
 */
export async function downloadCardAsPDF(elementId = 'printable-allergy-card-export', filename = 'allergiekaart_trustbite.pdf') {
  const element = document.getElementById(elementId);
  if (!element) return;

  try {
    const canvas = await html2canvas(element, {
      scale: 3,
      useCORS: true,
      backgroundColor: '#ffffff',
      logging: false
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('portrait', 'mm', 'a4');
    
    const pageWidth = pdf.internal.pageSize.getWidth(); // 210mm
    const pageHeight = pdf.internal.pageSize.getHeight(); // 297mm
    const startY = 22; // mm top margin
    const bottomMargin = 12; // mm bottom margin
    const maxAvailableHeight = pageHeight - startY - bottomMargin; // ~263mm max height available

    // Target width on A4 page
    let imgWidth = 130; // mm
    let imgHeight = (canvas.height * imgWidth) / canvas.width;

    // Constrain height if total card sheet is tall so it fits 100% on Page 1 without clipping
    if (imgHeight > maxAvailableHeight) {
      imgHeight = maxAvailableHeight;
      imgWidth = (canvas.width * imgHeight) / canvas.height;
    }

    const xPos = (pageWidth - imgWidth) / 2;

    // Header Title on PDF Page
    pdf.setFontSize(15);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(15, 23, 42); // #0f172a
    pdf.text('TrustBite Allergiekaart / Allergy Card', pageWidth / 2, 11, { align: 'center' });

    // Subtitle Instructions
    pdf.setFontSize(9);
    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(100, 116, 139); // #64748b
    pdf.text('Knip uit langs de stippellijn en vouw dubbel op de getrokken lijn.', pageWidth / 2, 17, { align: 'center' });

    // Render 100% Complete Card Sheet
    pdf.addImage(imgData, 'PNG', xPos, startY, imgWidth, imgHeight);

    // Footer note on PDF Page
    const footerY = Math.min(startY + imgHeight + 6, pageHeight - 4);
    pdf.setFontSize(8);
    pdf.setTextColor(148, 163, 184); // #94a3b8
    pdf.text('Gegenereerd via TrustBite Card Builder — Ready to travel safely.', pageWidth / 2, footerY, { align: 'center' });

    pdf.save(filename);
  } catch (err) {
    console.error('Error generating PDF:', err);
    alert('Kon PDF niet genereren. Probeer het opnieuw.');
  }
}

/**
 * Triggers browser print dialog for direct A4 printing
 */
export function printCardDirectly() {
  window.print();
}
