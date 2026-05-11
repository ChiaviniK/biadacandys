import './style.css'
import sunflowerImg from './assets/sunflower.png'

document.querySelector('#app').innerHTML = `
  <img src="${sunflowerImg}" class="sunflower-decoration sunflower-top-right" alt="">
  <img src="${sunflowerImg}" class="sunflower-decoration sunflower-bottom-left" alt="">

  <header>
    <div class="logo-container">
      <img src="${sunflowerImg}" class="sunflower-icon" alt="Sunflower">
    </div>
    <h1>Bia da Candys</h1>
    <p class="subtitle">Doceria Gourmet - Feito com Amor</p>
  </header>

  <form id="orderForm">
    <div class="input-group">
      <label for="name">Nome do Cliente</label>
      <input type="text" id="name" name="name" placeholder="Seu nome completo" required>
    </div>

    <div class="input-group">
      <label for="product">Produto Desejado</label>
      <select id="product" name="product" required>
        <option value="" disabled selected>Selecione um produto</option>
        <option value="Bolo de festa">Bolo de festa</option>
        <option value="Bolo caseiro">Bolo caseiro</option>
        <option value="Cookies">Cookies</option>
        <option value="Paleta de bolo de cenoura">Paleta de bolo de cenoura</option>
      </select>
    </div>

    <div class="input-group">
      <label for="quantity">Quantidade / Tamanho</label>
      <input type="text" id="quantity" name="quantity" placeholder="Ex: 10 pessoas ou 5 unidades" required>
    </div>

    <div class="input-group">
      <label for="whatsapp">Seu WhatsApp</label>
      <input type="tel" id="whatsapp" name="whatsapp" placeholder="(13) 99999-9999" required>
    </div>

    <div class="input-group">
      <label for="address">Endereço de Entrega</label>
      <textarea id="address" name="address" rows="2" placeholder="Rua, número, bairro..." required></textarea>
    </div>

    <button type="submit" class="order-btn">
      <span>Fazer Pedido</span>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
    </button>
  </form>

  <a href="https://wa.me/5513999999999" class="whatsapp-float" target="_blank">
    <svg width="30" height="30" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
  </a>

  <footer>
    <p>&copy; 2026 Bia da Candys. Todos os direitos reservados.</p>
  </footer>
`

const form = document.getElementById('orderForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const formData = new FormData(form);
  const name = formData.get('name');
  const product = formData.get('product');
  const quantity = formData.get('quantity');
  const whatsapp = formData.get('whatsapp');
  const address = formData.get('address');
  
  const message = `*Novo Pedido - Bia da Candys*%0A%0A` +
                  `*Nome:* ${name}%0A` +
                  `*Produto:* ${product}%0A` +
                  `*Quantidade:* ${quantity}%0A` +
                  `*WhatsApp:* ${whatsapp}%0A` +
                  `*Endereço:* ${address}`;
                  
  const whatsappUrl = `https://wa.me/5513999999999?text=${message}`;
  
  window.open(whatsappUrl, '_blank');
});
