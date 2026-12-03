import { jsPDF } from 'jspdf';
import { WEDDING_DATA } from '../data/weddingData';

function loadImageAsDataUrl(src: string): Promise<string | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.drawImage(img, 0, 0);
        resolve(canvas.toDataURL('image/jpeg', 0.9));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function generateInvitationPdf(): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageW = 210;
  const pageH = 297;

  // Royal Ivory Background
  doc.setFillColor(255, 249, 239); // #FFF9EF
  doc.rect(0, 0, pageW, pageH, 'F');

  // Outer Royal Maroon Frame
  doc.setDrawColor(101, 13, 32); // #650D20
  doc.setLineWidth(2.4);
  doc.rect(8, 8, pageW - 16, pageH - 16);

  // Inner Antique Gold Double Borders
  doc.setDrawColor(198, 161, 91); // #C6A15B
  doc.setLineWidth(0.9);
  doc.rect(11.5, 11.5, pageW - 23, pageH - 23);
  doc.setLineWidth(0.4);
  doc.rect(13.5, 13.5, pageW - 27, pageH - 27);

  // Corner gold accents
  const corners: [number, number][] = [
    [13.5, 13.5],
    [pageW - 13.5, 13.5],
    [13.5, pageH - 13.5],
    [pageW - 13.5, pageH - 13.5],
  ];
  doc.setFillColor(198, 161, 91);
  corners.forEach(([cx, cy]) => {
    doc.circle(cx, cy, 1.8, 'F');
  });

  // Top Header Band (Maroon)
  doc.setFillColor(101, 13, 32);
  doc.roundedRect(20, 19, pageW - 40, 23, 3, 3, 'F');
  doc.setDrawColor(198, 161, 91);
  doc.setLineWidth(0.6);
  doc.roundedRect(21.5, 20.5, pageW - 43, 20, 2.5, 2.5);

  doc.setTextColor(243, 227, 184);
  doc.setFont('times', 'italic');
  doc.setFontSize(10);
  doc.text(WEDDING_DATA.invocation, pageW / 2, 26.5, { align: 'center' });

  doc.setTextColor(255, 249, 239);
  doc.setFont('times', 'bold');
  doc.setFontSize(15);
  doc.text("RACHAMALLU'S WEDDING INVITATION", pageW / 2, 34.5, { align: 'center' });

  doc.setTextColor(198, 161, 91);
  doc.setFont('times', 'italic');
  doc.setFontSize(9.5);
  doc.text(WEDDING_DATA.blessingsLine, pageW / 2, 39.5, { align: 'center' });

  // Couple Portrait Photograph
  const coupleImg = await loadImageAsDataUrl('/images/couple-portrait.jpg');
  let cursorY = 48;
  if (coupleImg) {
    const imgW = 76;
    const imgH = 50.6;
    const imgX = (pageW - imgW) / 2;
    doc.setDrawColor(198, 161, 91);
    doc.setLineWidth(1.2);
    doc.rect(imgX - 1.5, cursorY - 1.5, imgW + 3, imgH + 3);
    doc.addImage(coupleImg, 'JPEG', imgX, cursorY, imgW, imgH);
    cursorY += imgH + 8;
  } else {
    cursorY = 52;
  }

  // Couple Names
  doc.setTextColor(101, 13, 32);
  doc.setFont('times', 'bold');
  doc.setFontSize(20);
  doc.text(`${WEDDING_DATA.groom.formalName}  &  ${WEDDING_DATA.bride.formalName}`, pageW / 2, cursorY, {
    align: 'center',
  });

  cursorY += 6;
  doc.setTextColor(22, 75, 53); // Traditional Green #164B35
  doc.setFont('times', 'italic');
  doc.setFontSize(11);
  doc.text(`"${WEDDING_DATA.couple.subtitle}"`, pageW / 2, cursorY, { align: 'center' });

  // Gold Separator
  cursorY += 4.5;
  doc.setDrawColor(198, 161, 91);
  doc.setLineWidth(0.7);
  doc.line(42, cursorY, pageW - 42, cursorY);

  // Invitation Message & Bride Parents
  cursorY += 6.5;
  doc.setTextColor(64, 9, 20);
  doc.setFont('times', 'normal');
  doc.setFontSize(10.5);
  const msgLines = doc.splitTextToSize(WEDDING_DATA.ceremony.invitationMessage, 154);
  doc.text(msgLines, pageW / 2, cursorY, { align: 'center' });
  cursorY += msgLines.length * 5 + 3;

  doc.setFont('times', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(101, 13, 32);
  doc.text(`Bride's Parents: ${WEDDING_DATA.brideParents.names}`, pageW / 2, cursorY, {
    align: 'center',
  });
  cursorY += 4.5;
  doc.setFont('times', 'normal');
  doc.setFontSize(9.5);
  doc.text(WEDDING_DATA.brideParents.location, pageW / 2, cursorY, { align: 'center' });

  // Muhurtham & Wedding Venue Box
  cursorY += 7;
  doc.setFillColor(245, 235, 221); // #F5EBDD
  doc.setDrawColor(198, 161, 91);
  doc.setLineWidth(0.7);
  doc.roundedRect(20, cursorY, pageW - 40, 44, 2.5, 2.5, 'FD');

  doc.setTextColor(101, 13, 32);
  doc.setFont('times', 'bold');
  doc.setFontSize(12);
  doc.text('THE WEDDING CEREMONY & MUHURTHAM', pageW / 2, cursorY + 7, { align: 'center' });

  doc.setFont('times', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(22, 75, 53);
  doc.text(
    `${WEDDING_DATA.ceremony.muhurtham.day}, ${WEDDING_DATA.ceremony.muhurtham.date}  •  Time: ${WEDDING_DATA.ceremony.muhurtham.time}`,
    pageW / 2,
    cursorY + 14.5,
    { align: 'center' }
  );

  doc.setFont('times', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(64, 9, 20);
  doc.text(
    `${WEDDING_DATA.ceremony.muhurtham.nakshatram}  |  ${WEDDING_DATA.ceremony.muhurtham.lagnam}`,
    pageW / 2,
    cursorY + 20.5,
    { align: 'center' }
  );

  doc.setFont('times', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(101, 13, 32);
  doc.text(`Venue: ${WEDDING_DATA.ceremony.venue.name}`, pageW / 2, cursorY + 28.5, {
    align: 'center',
  });
  doc.setFont('times', 'normal');
  doc.setFontSize(10);
  doc.text(
    `${WEDDING_DATA.ceremony.venue.address}  •  ${WEDDING_DATA.ceremony.venue.dinner}`,
    pageW / 2,
    cursorY + 34.5,
    { align: 'center' }
  );
  doc.setTextColor(22, 75, 53);
  doc.setFontSize(8.5);
  doc.text(`Maps: ${WEDDING_DATA.ceremony.venue.mapsUrl}`, pageW / 2, cursorY + 40, {
    align: 'center',
  });

  // Reception Box
  cursorY += 49;
  doc.setFillColor(101, 13, 32);
  doc.setDrawColor(198, 161, 91);
  doc.roundedRect(20, cursorY, pageW - 40, 32, 2.5, 2.5, 'FD');

  doc.setTextColor(243, 227, 184);
  doc.setFont('times', 'bold');
  doc.setFontSize(12);
  doc.text('RECEPTION', pageW / 2, cursorY + 7, { align: 'center' });

  doc.setTextColor(255, 249, 239);
  doc.setFontSize(10.5);
  doc.text(
    `${WEDDING_DATA.reception.date}  •  ${WEDDING_DATA.reception.time}  •  ${WEDDING_DATA.reception.dinner}`,
    pageW / 2,
    cursorY + 14,
    { align: 'center' }
  );

  doc.setTextColor(243, 227, 184);
  doc.setFont('times', 'bold');
  doc.setFontSize(11);
  doc.text(WEDDING_DATA.reception.venueName, pageW / 2, cursorY + 21, { align: 'center' });

  doc.setTextColor(255, 249, 239);
  doc.setFont('times', 'normal');
  doc.setFontSize(9.5);
  doc.text(WEDDING_DATA.reception.address, pageW / 2, cursorY + 27, { align: 'center' });

  // Hosts & Best Compliments
  cursorY += 40;
  doc.setTextColor(101, 13, 32);
  doc.setFont('times', 'bold');
  doc.setFontSize(10.5);
  doc.text('WEDDING HOSTS', pageW / 2, cursorY, { align: 'center' });
  cursorY += 5;
  doc.setFont('times', 'normal');
  doc.setFontSize(10.5);
  doc.text(WEDDING_DATA.family.hosts.join('  &  '), pageW / 2, cursorY, { align: 'center' });

  cursorY += 8;
  doc.setFont('times', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(22, 75, 53);
  doc.text('WITH BEST COMPLIMENTS FROM', pageW / 2, cursorY, { align: 'center' });
  cursorY += 5;
  doc.setFont('times', 'normal');
  doc.setTextColor(64, 9, 20);
  doc.setFontSize(9.5);
  doc.text(WEDDING_DATA.family.compliments.join('  •  '), pageW / 2, cursorY, { align: 'center' });

  // Footer Signoff
  doc.setDrawColor(198, 161, 91);
  doc.line(55, pageH - 27, pageW - 55, pageH - 27);
  doc.setFont('times', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(101, 13, 32);
  doc.text('DR. AMARESHWAR  &  CHANDANA  •  13 & 14 DECEMBER 2026', pageW / 2, pageH - 21, {
    align: 'center',
  });
  doc.setFont('times', 'italic');
  doc.setFontSize(9);
  doc.text('With Love & Blessings, Rachamallu Family', pageW / 2, pageH - 16.5, {
    align: 'center',
  });

  doc.save('Rachamallu-Wedding-Invitation-Amareshwar-Chandana.pdf');
}
