document.addEventListener("DOMContentLoaded", function() {
    
    var headerHTML = `
    <header class="site-header">
        <div class="header-banner">
            <h1>Tuto jeje</h1>
        </div>
        <div class="nav-container">
            <nav class="nav-buttons">
                <a href="index.html" class="btn-nav">Inicio ></a>
                <a href="guias.html" class="btn-nav">Guias ></a>
                <a href="guias/index_categorias.html" class="btn-nav">Categorias ></a>
                <a href="lo_mas_nuevo.html" class="btn-nav">Lo mas nuevo ></a>
            </nav>
            <div class="user-section">
                <a href="usuario.html">
                    <img src="resources/usuario.png" alt="Perfil" class="user-icon">
                </a>
                <div class="auth-links">
                    <a href="usuario.html" style="font-weight: bold; text-decoration: none;">Usuario</a>
                    <a href="index.html">Cerrar sesión</a>
                </div>
            </div>
        </div>
    </header>
    `;

    var footerHTML = `
    <footer class="site-footer">
        <div class="footer-content">
            <div class="footer-column">
                <h3>Nosotros somos:</h3>
                <ul class="social-list">
                    <li><img src="resources/facebook.png" alt="Facebook" class="social-icon"> Facebook</li>
                    <li><img src="resources/instagram.png" alt="Instagram" class="social-icon"> Instagram</li>
                    <li><img src="resources/tiktok.png" alt="Tiktok" class="social-icon"> Tiktok</li>
                    <li><img src="resources/twitter.png" alt="Twitter" class="social-icon"> X/Twitter</li>
                    <li><img src="resources/pinterest.png" alt="Pinterest" class="social-icon"> Pinterest</li>
                </ul>
            </div>
            <div class="footer-column contact-info">
                <h3>Contacto: --------</h3>
                <p>Correo electronico: ----@----.com</p>
                <p>Num telefonico: ----------</p>
                <p><a href="nosotros_somos.html" style="color: inherit; text-decoration: underline;">Más información</a></p>
            </div>
        </div>
    </footer>
    `;

    document.getElementById('header-placeholder').innerHTML = headerHTML;
    document.getElementById('footer-placeholder').innerHTML = footerHTML;

});