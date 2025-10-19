
document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');

  navbar.innerHTML = `
    <nav class="nav">
      <div class="nav-left">
        <h1 class="brand">Tienda venus</h1>
      </div>
      <button id="menu-toggle" class="menu-toggle">☰</button>
      <ul class="nav-links" id="nav-links">
        <li><a href="index.html">Inicio</a></li>
        <li><a href="#">Productos</a></li>
        <li><a href="#">Ofertas</a></li>
        <li><a href="#">Contacto</a></li>
        <li><a href="carrito.html" class="cart-link">🛒 Carrito</a></li>
      </ul>
    </nav>
  `;

  
  const toggle = document.getElementById('menu-toggle');
  const links = document.getElementById('nav-links');

  toggle.addEventListener('click', () => {
    links.classList.toggle('show');
  });
});