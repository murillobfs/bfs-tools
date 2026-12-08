// Gera o "Pix Copia e Cola" (BR Code / EMV) com valor e identificador do pedido, e o QR Code correspondente.
(function () {
  function field(id, value) {
    const v = String(value);
    return id + String(v.length).padStart(2, "0") + v;
  }
  function crc16(str) {
    let crc = 0xffff;
    for (let i = 0; i < str.length; i++) {
      crc ^= str.charCodeAt(i) << 8;
      for (let j = 0; j < 8; j++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
    }
    return crc.toString(16).toUpperCase().padStart(4, "0");
  }
  function clean(text, max) {
    return String(text || "")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^A-Za-z0-9 .-]/g, "").trim().toUpperCase().slice(0, max);
  }
  window.buildPixPayload = function ({ key, name, city, amountCents, txid }) {
    const gui = field("00", "br.gov.bcb.pix") + field("01", String(key).trim());
    let p = field("00", "01") +
      field("26", gui) +
      field("52", "0000") +
      field("53", "986") +
      field("54", (amountCents / 100).toFixed(2)) +
      field("58", "BR") +
      field("59", clean(name, 25) || "BFS TOOLS") +
      field("60", clean(city, 15) || "SAO PAULO") +
      field("62", field("05", String(txid || "***").replace(/[^A-Za-z0-9]/g, "").slice(0, 25) || "***"));
    p += "6304";
    return p + crc16(p);
  };
  window.renderQr = function (el, text) {
    const qr = qrcode(0, "M");
    qr.addData(text);
    qr.make();
    el.innerHTML = qr.createSvgTag({ cellSize: 6, margin: 2, scalable: true });
    const svg = el.querySelector("svg");
    if (svg) { svg.style.background = "#fff"; svg.style.borderRadius = "12px"; svg.style.width = "100%"; svg.style.height = "auto"; }
  };
  window.brl = (cents) => (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
})();
