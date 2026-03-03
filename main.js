// Interações simples e utilitárias da plataforma Khaireluna Tech.
// Este arquivo foi pensado para ser fácil de estender com módulos futuros.

// Simulação de clique em produtos (substitua com checkout real depois)
document.addEventListener('click', (ev) => {
  const btn = ev.target.closest('button[data-product]');
  if (!btn) return;
  const productId = btn.getAttribute('data-product');
  alert(`Produto selecionado: ${productId}\nEm breve, área de download e checkout.`);
});

// Validação e envio do formulário de contato (simulado)
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const status = document.getElementById('form-status');
    status.textContent = 'Enviando...';

    // Captura simples dos dados do formulário
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      // Ponto de integração:
      // Substitua pela sua API (ex.: fetch('https://api.seudominio.com/contact', { method: 'POST', body: JSON.stringify(data) ... }))
      await new Promise((r) => setTimeout(r, 1000));
      status.textContent = 'Mensagem enviada! Retornaremos em breve.';
      form.reset();
    } catch (err) {
      status.textContent = 'Erro ao enviar. Tente novamente mais tarde.';
      status.style.color = '#ff6b6b';
    }
  });
}