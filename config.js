// Configuração pública do site (nada aqui é segredo: a chave "anon" do Supabase é feita para ficar no navegador;
// a segurança fica nas regras do banco). Preencha depois de criar o projeto no Supabase.
window.BFS_CONFIG = {
  supabaseUrl: "https://cdfnyljnawseoumlpcjz.supabase.co",
  supabaseAnonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNkZm55bGpuYXdzZW91bWxwY2p6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY3NTM2NTIsImV4cCI6MjExMjMyOTY1Mn0.Gk_xYZJbM0SJdKANYbC8uJ6n7-V0kLgSMLN1lh5jqa0",
  // Repositório das versões (o site baixa o arquivo mais recente direto, sem abrir o GitHub)
  repo: "murillobfs/bfs-tools",
  // Link enviado ao cliente: abre o site e já começa o download
  downloadUrl: "https://murillobfs.github.io/bfs-tools/?baixar=1",
  // Área do cliente (login, licença, dias restantes, download)
  accountUrl: "https://murillobfs.github.io/bfs-tools/conta.html",
  // Preço do mensal, para mostrar o valor cheio riscado nos planos com desconto
  monthlyCents: 1199,
};

// Contador de visitas (anônimo): um código aleatório do navegador, sem IP nem dados pessoais.
// Eventos: visita (ao abrir a página), download, checkout (pedido criado).
window.bfsTrack = function (event) {
  try {
    var c = window.BFS_CONFIG;
    if (!c || /admin\.html$/i.test(location.pathname)) return;
    var v = "";
    try {
      v = localStorage.getItem("bfs-vid") || "";
      if (!v) { v = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem("bfs-vid", v); }
    } catch (e) { }
    var ref = "", q = new URLSearchParams(location.search);
    try { var u = new URL(document.referrer); if (u.hostname && u.hostname !== location.hostname) ref = u.hostname.replace(/^www\./, ""); } catch (e) { }
    if (q.get("utm_source")) ref = q.get("utm_source");
    if (q.get("cupom")) ref = "cupom " + q.get("cupom").toUpperCase();
    var page = location.pathname.replace(/^\/bfs-tools/, "").replace(/index\.html$/, "") || "/";
    fetch(c.supabaseUrl + "/rest/v1/rpc/track_event", {
      method: "POST", keepalive: true,
      headers: { apikey: c.supabaseAnonKey, Authorization: "Bearer " + c.supabaseAnonKey, "Content-Type": "application/json" },
      body: JSON.stringify({ p_event: event, p_page: page, p_ref: ref, p_visitor: v }),
    }).catch(function () { });
  } catch (e) { }
};
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { window.bfsTrack("visita"); });
else window.bfsTrack("visita");

// Quem entrou no Painel ADM neste navegador vê o atalho "Painel ADM" no site (o painel continua exigindo login de administrador).
(function () {
  function show() {
    try {
      var admin = Object.keys(localStorage).some(function (k) { return /^sb-.*-auth-token$/.test(k); });
      var el = document.getElementById("navAdmin");
      if (admin && el) el.style.display = "";
    } catch (e) { }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", show); else show();
})();
