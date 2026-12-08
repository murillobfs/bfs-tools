// Configuração pública do site (nada aqui é segredo: a chave "anon" do Supabase é feita para ficar no navegador;
// a segurança fica nas regras do banco).
window.BFS_CONFIG = {
  supabaseUrl: "https://cdfnyljnawseoumlpcjz.supabase.co",
  supabaseAnonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNkZm55bGpuYXdzZW91bWxwY2p6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY3NTM2NTIsImV4cCI6MjExMjMyOTY1Mn0.Gk_xYZJbM0SJdKANYbC8uJ6n7-V0kLgSMLN1lh5jqa0",
  // Download sempre da versão mais recente publicada no GitHub
  downloadUrl: "https://github.com/murillobfs/bfs-tools/releases/latest",
  // Preço do mensal, para mostrar o valor cheio riscado nos planos com desconto
  monthlyCents: 1199,
};
