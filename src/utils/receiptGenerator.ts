import type { Cart, User, Branch } from '../types';

interface ReceiptData {
  cart: Cart;
  user: User | null;
  branch: Branch | null;
  receiptId: string;
  date: Date;
}

/**
 * Generates a POS-style thermal receipt PDF
 * Standard thermal paper width: 80mm (≈226 points) or 58mm (≈164 points)
 */
export function generateReceiptPDF(data: ReceiptData): void {
  const { cart, user, branch, receiptId, date } = data;
  
  // Create a new window for the receipt
  const receiptWindow = window.open('', '_blank', 'width=320,height=600');
  if (!receiptWindow) {
    alert('Please allow popups to print the receipt');
    return;
  }

  const newQuota = user ? user.quotaRemaining - cart.total : 0;
  const formattedDate = date.toLocaleDateString('en-RW', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
  const formattedTime = date.toLocaleTimeString('en-RW', {
    hour: '2-digit',
    minute: '2-digit',
  });

  // Generate receipt HTML styled like thermal paper
  const receiptHTML = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>AFOS Receipt - ${receiptId}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&display=swap');
    
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: 'JetBrains Mono', 'Courier New', monospace;
      font-size: 12px;
      line-height: 1.4;
      background: #f5f5f5;
      padding: 10px;
    }
    
    .receipt {
      width: 280px;
      background: white;
      padding: 20px 15px;
      margin: 0 auto;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    
    .header {
      text-align: center;
      border-bottom: 2px dashed #333;
      padding-bottom: 15px;
      margin-bottom: 15px;
    }
    
    .logo {
      font-size: 28px;
      font-weight: 700;
      letter-spacing: 4px;
      margin-bottom: 5px;
    }
    
    .store-name {
      font-size: 10px;
      letter-spacing: 2px;
      color: #666;
      margin-bottom: 8px;
    }
    
    .branch {
      font-size: 11px;
      font-weight: 500;
    }
    
    .section {
      margin-bottom: 15px;
    }
    
    .section-title {
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 1px;
      color: #666;
      margin-bottom: 8px;
      text-transform: uppercase;
    }
    
    .info-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 4px;
      font-size: 11px;
    }
    
    .info-label {
      color: #666;
    }
    
    .info-value {
      font-weight: 500;
    }
    
    .divider {
      border-top: 1px dashed #ccc;
      margin: 12px 0;
    }
    
    .divider-double {
      border-top: 2px dashed #333;
      margin: 15px 0;
    }
    
    .items-header {
      display: flex;
      justify-content: space-between;
      font-size: 10px;
      font-weight: 700;
      color: #666;
      padding-bottom: 5px;
      border-bottom: 1px solid #eee;
      margin-bottom: 8px;
    }
    
    .item {
      display: flex;
      justify-content: space-between;
      margin-bottom: 6px;
      font-size: 11px;
    }
    
    .item-name {
      flex: 1;
      padding-right: 10px;
    }
    
    .item-qty {
      width: 30px;
      text-align: center;
    }
    
    .item-price {
      width: 70px;
      text-align: right;
      font-weight: 500;
    }
    
    .total-section {
      background: #f8f8f8;
      padding: 12px;
      margin: 0 -15px;
    }
    
    .total-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 5px;
    }
    
    .total-row.grand {
      font-size: 16px;
      font-weight: 700;
      margin-top: 8px;
      padding-top: 8px;
      border-top: 2px solid #333;
    }
    
    .payment-method {
      text-align: center;
      padding: 10px;
      background: #e8f5e9;
      margin: 15px -15px;
      font-weight: 500;
      color: #2e7d32;
    }
    
    .quota-box {
      text-align: center;
      padding: 10px;
      border: 2px dashed #1976d2;
      margin-bottom: 15px;
    }
    
    .quota-label {
      font-size: 10px;
      color: #666;
      margin-bottom: 3px;
    }
    
    .quota-value {
      font-size: 14px;
      font-weight: 700;
      color: #1976d2;
    }
    
    .footer {
      text-align: center;
      padding-top: 15px;
      border-top: 2px dashed #333;
    }
    
    .thank-you {
      font-size: 14px;
      font-weight: 700;
      margin-bottom: 8px;
    }
    
    .footer-text {
      font-size: 9px;
      color: #666;
      line-height: 1.6;
    }
    
    .barcode {
      text-align: center;
      margin: 15px 0;
      font-size: 8px;
      letter-spacing: 2px;
    }
    
    .barcode-lines {
      font-family: 'Libre Barcode 39', cursive;
      font-size: 40px;
      letter-spacing: -2px;
    }
    
    .receipt-id {
      font-size: 10px;
      color: #999;
      text-align: center;
      margin-top: 10px;
    }
    
    @media print {
      body {
        background: white;
        padding: 0;
      }
      .receipt {
        box-shadow: none;
        width: 100%;
        max-width: 280px;
      }
      .no-print {
        display: none;
      }
    }
  </style>
</head>
<body>
  <div class="receipt">
    <!-- Header -->
    <div class="header">
      <div class="logo">AFOS</div>
      <div class="store-name">ARMED FORCES SHOP</div>
      <div class="branch">${branch?.name || 'AFOS Store'}</div>
    </div>
    
    <!-- Transaction Info -->
    <div class="section">
      <div class="info-row">
        <span class="info-label">Date:</span>
        <span class="info-value">${formattedDate}</span>
      </div>
      <div class="info-row">
        <span class="info-label">Time:</span>
        <span class="info-value">${formattedTime}</span>
      </div>
      <div class="info-row">
        <span class="info-label">Receipt #:</span>
        <span class="info-value">${receiptId}</span>
      </div>
      ${user ? `
      <div class="info-row">
        <span class="info-label">Customer:</span>
        <span class="info-value">${user.name}</span>
      </div>
      <div class="info-row">
        <span class="info-label">Service #:</span>
        <span class="info-value">${user.serviceNumber}</span>
      </div>
      ` : ''}
    </div>
    
    <div class="divider-double"></div>
    
    <!-- Items -->
    <div class="section">
      <div class="items-header">
        <span>ITEM</span>
        <span>QTY</span>
        <span>PRICE</span>
      </div>
      ${cart.items.map(item => `
        <div class="item">
          <span class="item-name">${item.name}</span>
          <span class="item-qty">${item.quantity}</span>
          <span class="item-price">${(item.price * item.quantity).toLocaleString()}</span>
        </div>
      `).join('')}
    </div>
    
    <!-- Totals -->
    <div class="total-section">
      <div class="total-row">
        <span>Subtotal</span>
        <span>${cart.total.toLocaleString()} Rwf</span>
      </div>
      <div class="total-row">
        <span>Tax (0%)</span>
        <span>0 Rwf</span>
      </div>
      <div class="total-row grand">
        <span>TOTAL</span>
        <span>${cart.total.toLocaleString()} Rwf</span>
      </div>
    </div>
    
    <!-- Payment Method -->
    <div class="payment-method">
      ✓ PAID VIA ZIGAMA PAY
    </div>
    
    <!-- Remaining Quota -->
    ${user ? `
    <div class="quota-box">
      <div class="quota-label">REMAINING QUOTA</div>
      <div class="quota-value">${newQuota.toLocaleString()} Rwf</div>
    </div>
    ` : ''}
    
    <!-- Barcode -->
    <div class="barcode">
      <div>||||| |||| ||||| |||| ||||| ||||</div>
      <div>${receiptId}</div>
    </div>
    
    <!-- Footer -->
    <div class="footer">
      <div class="thank-you">Thank You!</div>
      <div class="footer-text">
        Serving those who serve<br>
        www.afos.rw<br>
        Customer Care: 0788 000 000
      </div>
    </div>
    
    <div class="receipt-id">
      Generated: ${new Date().toISOString()}
    </div>
  </div>
  
  <div class="no-print" style="text-align: center; margin-top: 20px;">
    <button onclick="window.print()" style="
      padding: 12px 30px;
      font-size: 14px;
      font-weight: bold;
      background: #1976d2;
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
    ">
      🖨️ Print Receipt
    </button>
    <button onclick="window.close()" style="
      padding: 12px 30px;
      font-size: 14px;
      font-weight: bold;
      background: #666;
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      margin-left: 10px;
    ">
      Close
    </button>
  </div>
  
  <script>
    // Auto-print after a short delay
    setTimeout(() => {
      window.print();
    }, 500);
  </script>
</body>
</html>
  `;

  receiptWindow.document.write(receiptHTML);
  receiptWindow.document.close();
}
