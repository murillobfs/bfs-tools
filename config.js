// Configuração pública do site (nada aqui é segredo: a chave "anon" do Supabase é feita para ficar no navegador;
// a segurança fica nas regras do banco).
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
