// Liga o painel Rota do Pão ao banco no Supabase (dados e login ficam no servidor).
window.ROTA_REMOTO = {
  url: 'https://hergwzzzmblnahwjjbqc.supabase.co',
  key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhlcmd3enp6bWJsbmFod2pqYnFjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ1MTAxMzYsImV4cCI6MjExMDA4NjEzNn0.HCaEe9Nt2MiLX4w3znRzwjVO0PWXCCkY4YJ8rPYvRYY',
  async rpc(nome, args) {
    const r = await fetch(this.url + '/rest/v1/rpc/' + nome, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: this.key,
        Authorization: 'Bearer ' + this.key
      },
      body: JSON.stringify(args || {})
    });
    if (!r.ok) throw Error('HTTP ' + r.status);
    const texto = await r.text();
    return texto ? JSON.parse(texto) : null;
  }
};

// Permite instalar o painel como app no celular e abrir sem sinal.
if ('serviceWorker' in navigator) {
  addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}
