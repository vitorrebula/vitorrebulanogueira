// Aplica o tema e o idioma salvos antes da primeira pintura, para a página não piscar.
// Fica em arquivo próprio porque a CSP não permite scripts inline. As chaves são as de src/lib/preferences.ts.
try {
  if (localStorage.getItem('theme') === 'light') {
    document.documentElement.dataset.theme = 'light'
    document.querySelector('meta[name="color-scheme"]').content = 'light'
  }
  if (localStorage.getItem('lang') === 'en') document.documentElement.lang = 'en'
} catch {
  // Sem acesso ao armazenamento: segue com o tema escuro em português.
}
