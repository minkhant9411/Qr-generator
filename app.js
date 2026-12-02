const form = document.getElementById('qr-form');
const urlInput = document.getElementById('url-input');
const sizeSelect = document.getElementById('size-select');
const fgColorInput = document.getElementById('fg-color');
const colorLabel = document.getElementById('color-label');
const qrContainer = document.getElementById('qrcode');
const activeUrlText = document.getElementById('active-url');
const downloadBtn = document.getElementById('download-btn');

// Update hex label when color picker changes
fgColorInput.addEventListener('input', (e) => {
  colorLabel.textContent = e.target.value;
});

function generateQR() {
  const url = urlInput.value.trim();
  if (!url) return;

  const size = parseInt(sizeSelect.value, 10);
  const colorDark = fgColorInput.value;

  // Clear previous QR code
  qrContainer.innerHTML = '';

  new QRCode(qrContainer, {
    text: url,
    width: size,
    height: size,
    colorDark: colorDark,
    colorLight: '#ffffff',
    correctLevel: QRCode.CorrectLevel.H // High error correction
  });

  // Scale preview visually if 512px is selected so it fits the card cleanly
  const generatedElements = qrContainer.querySelectorAll('canvas, img');
  generatedElements.forEach((el) => {
    el.style.maxWidth = '220px';
    el.style.maxHeight = '220px';
  });

  activeUrlText.textContent = url;
}

// Download QR code with clean white padding around it
downloadBtn.addEventListener('click', () => {
  const canvas = qrContainer.querySelector('canvas');
  if (!canvas) return;

  const padding = 24;
  const exportCanvas = document.createElement('canvas');
  exportCanvas.width = canvas.width + padding * 2;
  exportCanvas.height = canvas.height + padding * 2;

  const ctx = exportCanvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
  ctx.drawImage(canvas, padding, padding);

  const link = document.createElement('a');
  link.download = 'qrcode.png';
  link.href = exportCanvas.toDataURL('image/png');
  link.click();
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  generateQR();
});

// Generate initial QR on load
window.addEventListener('DOMContentLoaded', generateQR);
