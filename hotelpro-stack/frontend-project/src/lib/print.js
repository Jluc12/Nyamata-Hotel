export function printHTML(title, body) {
  const w = window.open("", "_blank", "width=800,height=900");
  w.document.write(`<!doctype html><html><head><title>${title}</title>
    <style>
      body{font-family:Inter,system-ui,sans-serif;color:#072828;padding:32px;}
      h1{font-family:'Playfair Display',serif;margin:0 0 4px;}
      .muted{color:#0728288c;font-size:12px;}
      table{width:100%;border-collapse:collapse;margin-top:16px;}
      th,td{text-align:left;padding:8px 10px;border-bottom:1px solid #07282814;font-size:13px;}
      th{background:#fbf8f1;text-transform:uppercase;font-size:11px;letter-spacing:.08em;}
      .right{text-align:right;}
      .total{font-size:18px;font-weight:700;margin-top:16px;}
      .brand{display:flex;align-items:center;gap:10px;margin-bottom:18px;}
      .badge{display:inline-block;padding:3px 8px;border-radius:999px;background:#fbf8f1;font-size:11px;}
    </style></head><body>
    <div class="brand"><div style="width:36px;height:36px;border-radius:10px;background:linear-gradient(135deg,#e6c068,#b88a32);"></div>
      <div><h1>HotelPro Rwanda</h1><div class="muted">Kigali · Hospitality OS</div></div>
    </div>
    ${body}
    <p class="muted" style="margin-top:32px">Thank you for your business.</p>
    <script>window.onload=()=>{window.print();}</script>
    </body></html>`);
  w.document.close();
}
