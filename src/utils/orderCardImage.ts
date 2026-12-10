import type { SavedOrder } from '../components/BookingSection';
import { formatVND } from './divinationMath';

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = text.split(/\r?\n/);
  const lines: string[] = [];

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) {
      lines.push('');
      continue;
    }
    const words = trimmed.split(/\s+/);
    let current = '';

    for (const word of words) {
      const testLine = current ? `${current} ${word}` : word;
      if (ctx.measureText(testLine).width <= maxWidth) {
        current = testLine;
      } else {
        if (current) lines.push(current);
        // Handle single ultra-long token
        if (ctx.measureText(word).width > maxWidth) {
          let chunk = '';
          for (const ch of word) {
            if (ctx.measureText(chunk + ch).width <= maxWidth) {
              chunk += ch;
            } else {
              if (chunk) lines.push(chunk);
              chunk = ch;
            }
          }
          current = chunk;
        } else {
          current = word;
        }
      }
    }
    if (current) lines.push(current);
  }

  return lines.length > 0 ? lines : ['(Không có ghi chú thêm)'];
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawMiniPinkCapybara(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
  ctx.save();
  ctx.translate(cx, cy);

  // Soft shadow
  ctx.fillStyle = 'rgba(222, 145, 175, 0.28)';
  ctx.beginPath();
  ctx.ellipse(0, 34, 34, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Legs
  ctx.fillStyle = '#F4A7C3';
  ctx.strokeStyle = '#D97298';
  ctx.lineWidth = 2.2;
  drawRoundedRect(ctx, -20, 14, 10, 18, 5);
  ctx.fill();
  ctx.stroke();
  drawRoundedRect(ctx, 12, 14, 10, 18, 5);
  ctx.fill();
  ctx.stroke();

  // Chubby body
  ctx.fillStyle = '#F9C1D5';
  drawRoundedRect(ctx, -36, -10, 62, 34, 17);
  ctx.fill();
  ctx.stroke();

  // Belly highlight
  ctx.fillStyle = '#FFE8F0';
  ctx.beginPath();
  ctx.ellipse(-6, 9, 20, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.fillStyle = '#F9C1D5';
  drawRoundedRect(ctx, 4, -22, 36, 28, 13);
  ctx.fill();
  ctx.stroke();

  // Ear
  ctx.fillStyle = '#F3A2BF';
  ctx.beginPath();
  ctx.ellipse(12, -23, 5, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Yuzu orange on head
  ctx.fillStyle = '#FFD17A';
  ctx.strokeStyle = '#D98B38';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(22, -28, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Leaf
  ctx.fillStyle = '#89C997';
  ctx.strokeStyle = '#539464';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(27, -34, 4, 2.2, -0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Happy eye + cheek + snoot
  ctx.strokeStyle = '#593B43';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(23, -10, 3.5, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();

  ctx.fillStyle = 'rgba(255, 139, 176, 0.75)';
  ctx.beginPath();
  ctx.ellipse(21, -5, 4, 2.4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#EA90B0';
  ctx.beginPath();
  ctx.ellipse(36, -8, 5.2, 4.4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function generateOrderCardDataUrl(order: SavedOrder): string {
  const width = 960;
  const paddingX = 56;
  const innerWidth = width - paddingX * 2;
  const cardPad = 36;
  const textMaxWidth = innerWidth - cardPad * 2;

  // Measure wrapped text height first using an offscreen canvas
  const measureCanvas = document.createElement('canvas');
  const mCtx = measureCanvas.getContext('2d');
  if (!mCtx) return '';

  const serviceLines: string[] = [];
  if (order.packages.length > 0) {
    for (const pkgName of order.packages) {
      mCtx.font = '600 22px "Plus Jakarta Sans", system-ui, sans-serif';
      const wrapped = wrapTextLines(mCtx, `• ${pkgName}`, textMaxWidth);
      serviceLines.push(...wrapped);
    }
  } else {
    serviceLines.push('• Đặt riêng Dự đoán tương lai (Solar Return)');
  }

  if (order.predictionCount > 0) {
    serviceLines.push(
      `• Dự đoán tương lai (15k/câu) × ${order.predictionCount} câu = ${formatVND(
        order.predictionCount * 15000
      )}`
    );
  }
  if (order.isRush) {
    serviceLines.push('• Ưu tiên trả kết quả gấp trong 24 giờ (×2 tổng đơn)');
  }

  mCtx.font = '500 21px "Plus Jakarta Sans", system-ui, sans-serif';
  const noteText =
    order.notes.trim() || 'Không có ghi chú thêm — xem chuẩn theo gói đã chọn.';
  const noteLines = wrapTextLines(mCtx, noteText, textMaxWidth);

  const serviceBoxHeight = 76 + serviceLines.length * 32 + 18;
  const noteBoxHeight = 74 + noteLines.length * 30 + 18;
  const height = 626 + serviceBoxHeight + noteBoxHeight + 190;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Pastel pink gradient background
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#FFF1F6');
  bg.addColorStop(0.55, '#FFF9FB');
  bg.addColorStop(1, '#FFF7EA');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Outer card frame
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#F2B6CC';
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, 28, 28, width - 56, height - 56, 34);
  ctx.fill();
  ctx.stroke();

  // Top Header Banner
  const headerGrad = ctx.createLinearGradient(paddingX, 52, width - paddingX, 200);
  headerGrad.addColorStop(0, '#FFEBF2');
  headerGrad.addColorStop(1, '#FFF6E8');
  ctx.fillStyle = headerGrad;
  ctx.strokeStyle = '#F3B8CE';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, paddingX, 54, innerWidth, 162, 24);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#9C4C6B';
  ctx.font = '700 17px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('PHIẾU THÔNG TIN & YÊU CẦU KHÁCH HÀNG', paddingX + 30, 94);

  ctx.fillStyle = '#C94F83';
  ctx.font = '800 44px "Playfair Display", Georgia, serif';
  ctx.fillText('@_capy.npnhien_', paddingX + 30, 152);

  ctx.fillStyle = '#6B4F58';
  ctx.font = '600 18px "JetBrains Mono", monospace';
  ctx.fillText(`Mã đơn: ${order.id}   ·   ${order.createdAt}`, paddingX + 30, 190);

  // Cute Pink Capybara on right side of banner
  drawMiniPinkCapybara(ctx, width - paddingX - 78, 136);

  // Section 1: Customer Info Box
  let cursorY = 242;
  const infoBoxHeight = 270;
  ctx.fillStyle = '#FFF9FB';
  ctx.strokeStyle = '#F3D6E1';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, paddingX, cursorY, innerWidth, infoBoxHeight, 22);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#C94F83';
  ctx.font = '700 18px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('1. THÔNG TIN KHÁCH HÀNG & CÁCH TRẢ LỜI', paddingX + cardPad, cursorY + 38);

  const col1X = paddingX + cardPad;
  const col2X = paddingX + innerWidth / 2 + 12;

  ctx.fillStyle = '#7C5F68';
  ctx.font = '600 16px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(`Tài khoản ${order.platform}`, col1X, cursorY + 76);
  ctx.fillText('Ngày / Tháng / Năm sinh', col2X, cursorY + 76);

  ctx.fillStyle = '#4D363D';
  ctx.font = '700 22px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(`@${order.account}`, col1X, cursorY + 106);
  ctx.fillText(order.birth, col2X, cursorY + 106);

  ctx.fillStyle = '#7C5F68';
  ctx.font = '600 16px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Giờ sinh', col1X, cursorY + 148);
  ctx.fillText('Nơi sinh (Tỉnh / TP)', col2X, cursorY + 148);

  ctx.fillStyle = '#4D363D';
  ctx.font = '700 21px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(order.time, col1X, cursorY + 178);
  ctx.fillText(order.place, col2X, cursorY + 178);

  ctx.fillStyle = '#7C5F68';
  ctx.font = '600 16px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Cách trả lời đã chọn (1 trong 2)', col1X, cursorY + 218);

  const replyLabel =
    order.replyFormat === 'text'
      ? '☑ Đọc tin nhắn (Shop nhắn tin giải chi tiết)'
      : '☑ Voice (Nghe ghi âm giọng đọc từ shop)';
  ctx.fillStyle = '#C94F83';
  ctx.font = '700 20px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(replyLabel, col1X, cursorY + 248);

  // Section 2: Selected Packages Box
  cursorY += infoBoxHeight + 22;
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#F3D6E1';
  drawRoundedRect(ctx, paddingX, cursorY, innerWidth, serviceBoxHeight, 22);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#C94F83';
  ctx.font = '700 18px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('2. GÓI DỊCH VỤ ĐÃ CHỌN', paddingX + cardPad, cursorY + 38);

  ctx.fillStyle = '#4D363D';
  ctx.font = '600 22px "Plus Jakarta Sans", system-ui, sans-serif';
  serviceLines.forEach((line, i) => {
    ctx.fillText(line, paddingX + cardPad, cursorY + 76 + i * 32);
  });

  // Section 3: Notes / Customer Requests Box
  cursorY += serviceBoxHeight + 22;
  ctx.fillStyle = '#FFFDF9';
  ctx.strokeStyle = '#F3D6E1';
  drawRoundedRect(ctx, paddingX, cursorY, innerWidth, noteBoxHeight, 22);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#4D8A99';
  ctx.font = '700 18px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('3. YÊU CẦU / CHỦ ĐỀ / CÂU HỎI CỦA KHÁCH', paddingX + cardPad, cursorY + 38);

  ctx.fillStyle = '#4D363D';
  ctx.font = '500 21px "Plus Jakarta Sans", system-ui, sans-serif';
  noteLines.forEach((line, i) => {
    ctx.fillText(line, paddingX + cardPad, cursorY + 74 + i * 30);
  });

  // Section 4: Payment & IG Send Instruction Box
  cursorY += noteBoxHeight + 24;
  ctx.fillStyle = '#FFF9E8';
  ctx.strokeStyle = '#E8CF8E';
  ctx.lineWidth = 2.5;
  drawRoundedRect(ctx, paddingX, cursorY, innerWidth, 160, 24);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#876A22';
  ctx.font = '700 17px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('TỔNG THANH TOÁN (CHUYỂN KHOẢN 100%)', paddingX + cardPad, cursorY + 40);

  ctx.fillStyle = '#C94F83';
  ctx.font = '800 36px "JetBrains Mono", monospace';
  ctx.fillText(formatVND(order.total), paddingX + cardPad, cursorY + 86);

  ctx.fillStyle = '#4D363D';
  ctx.font = '700 18px "JetBrains Mono", monospace';
  ctx.fillText(
    `Nội dung CK: CAPYNPNHIEN ${order.account} ${order.id}`,
    paddingX + cardPad,
    cursorY + 124
  );

  ctx.fillStyle = '#8F5168';
  ctx.font = '600 16px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(
    'Gửi ảnh này qua Instagram @_capy.npnhien_ kèm bill để chủ shop xác nhận đơn nhé ♡',
    paddingX + cardPad,
    cursorY + 150
  );

  return canvas.toDataURL('image/png');
}
