function Footer() {
  return (
    <footer className="footer">
    <div class="container footer__inner">
      <div class="footer__brand">
        <div class="brand brand--footer">
          <span class="brand__logo" aria-hidden="true">◇</span>
          <span class="brand__text">Idaz</span>
        </div>
        <p class="footer__text">A simple page for slicing into React components.</p>
      </div>

      <div class="footer__links">
        <div class="link-col">
          <div class="link-col__title">Product</div>
          <a class="link" href="#features">Features</a>
          <a class="link" href="#pricing">Pricing</a>
          <a class="link" href="#faq">FAQ</a>
        </div>

        <div class="link-col">
          <div class="link-col__title">Company</div>
          <a class="link" href="#">About</a>
          <a class="link" href="#">Careers</a>
          <a class="link" href="#">Contact</a>
        </div>

        <div class="link-col">
          <div class="link-col__title">Resources</div>
          <a class="link" href="#">Docs</a>
          <a class="link" href="#">Community</a>
          <a class="link" href="#">Support</a>
        </div>
      </div>
    </div>
      <div className="container footer__bottom">
        <span>© 2026 Idaz</span>
        <span>Made for slicing practice</span>
      </div>
    </footer>
  );
}

export default Footer;
