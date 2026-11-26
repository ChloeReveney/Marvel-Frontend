import "./footer.css";

const Footer = () => {
  return (
    <>
      <footer>
        <div className="container">
          <p>
            Projet réalisé par{" "}
            <a href="https://github.com/ChloeReveney" target="_blank">
              Chloé Reveney
            </a>{" "}
            pour{" "}
            <a href="https://www.lereacteur.io/" target="_blank">
              Le Reacteur
            </a>
          </p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
