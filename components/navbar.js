class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        nav {
          transition: all 0.3s ease;
        }
        .nav-link {
          position: relative;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: 0;
          left: 0;
          background-color: #3B82F6;
          transition: width 0.3s ease;
        }
        .nav-link:hover::after {
          width: 100%;
        }
      </style>
      <nav class="bg-white shadow-lg">
        <div class="max-w-6xl mx-auto px-4">
          <div class="flex justify-between">
            <div class="flex space-x-7">
              <div>
                <a href="#" class="flex items-center py-4 px-2">
                  <span class="font-semibold text-gray-900 text-2xl">websp.site</span>
</a>
              </div>
            </div>
            <div class="hidden md:flex items-center space-x-3">
              <a href="#servicos" class="nav-link py-4 px-2 text-gray-700 hover:text-primary transition duration-300">Serviços</a>
              <a href="#sobre" class="nav-link py-4 px-2 text-gray-700 hover:text-primary transition duration-300">Sobre</a>
              <a href="#contato" class="nav-link py-4 px-2 text-gray-700 hover:text-primary transition duration-300">Contato</a>
            </div>
            <div class="md:hidden flex items-center">
              <button class="outline-none mobile-menu-button">
                <i data-feather="menu" class="w-6 h-6 text-gray-700"></i>
              </button>
            </div>
          </div>
        </div>
      </nav>
    `;
  }
}

customElements.define('custom-navbar', CustomNavbar);