
document.addEventListener('click', (ev) => {
  const btn = ev.target.closest('button[data-product]');
  if (!btn) return;
  const productId = btn.getAttribute('data-product');
  alert(`Produto selecionado: ${productId}\nEm breve, área de download e checkout.`);
});


const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const status = document.getElementById('form-status');
    status.textContent = 'Enviando...';


    const data = Object.fromEntries(new FormData(form).entries());

    try {
     
      await new Promise((r) => setTimeout(r, 1000));
      status.textContent = 'Mensagem enviada! Retornaremos em breve.';
      form.reset();
    } catch (err) {
      status.textContent = 'Erro ao enviar. Tente novamente mais tarde.';
      status.style.color = '#ff6b6b';
    }
  });

}
