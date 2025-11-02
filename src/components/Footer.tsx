import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t bg-muted/50">
      <div className="container py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="mb-4">
              <span className="text-2xl font-bold bg-gradient-gold bg-clip-text text-transparent">
                CasinoCO
              </span>
            </div>
            <p className="mb-4 text-sm text-muted-foreground max-w-md">
              Tu guía confiable para descubrir los mejores casinos online regulados en Colombia. 
              Información actualizada, comparativas objetivas y recomendaciones verificadas.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Enlaces</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contacto
                </Link>
              </li>
              <li>
                <Link to="/terms-conditions" className="text-muted-foreground hover:text-primary transition-colors">
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link to="/cookie-policy" className="text-muted-foreground hover:text-primary transition-colors">
                  Política de Cookies
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Juego Responsable</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-destructive/10 text-destructive font-bold">
                  18+
                </span>
                <span>Solo mayores de edad</span>
              </div>
              <p className="text-xs text-muted-foreground mb-3">
                Si crees que tienes problemas con el juego, busca ayuda profesional.
              </p>
              <div className="space-y-2">
                <a 
                  href="https://www.coljuegos.gov.co/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block text-xs text-muted-foreground hover:text-primary transition-colors"
                >
                  Coljuegos
                </a>
                <a 
                  href="https://www.gamblingtherapy.org/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block text-xs text-muted-foreground hover:text-primary transition-colors"
                >
                  Gambling Therapy
                </a>
                <a 
                  href="https://www.begambleaware.org/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block text-xs text-muted-foreground hover:text-primary transition-colors"
                >
                  BeGambleAware
                </a>
                <a 
                  href="https://www.fejar.org/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block text-xs text-muted-foreground hover:text-primary transition-colors"
                >
                  FEJAR
                </a>
                <a 
                  href="https://www.jugadoresanonimos.org/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block text-xs text-muted-foreground hover:text-primary transition-colors"
                >
                  Jugadores Anónimos
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t pt-8">
          <div className="space-y-4">
            <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4">
              <h4 className="mb-2 text-sm font-semibold text-destructive">Aviso Legal</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Este sitio web es de carácter informativo y no opera como casa de apuestas. 
                Los enlaces a casinos online son de afiliados. Juega con responsabilidad. 
                El juego debe ser una forma de entretenimiento, no una manera de ganar dinero. 
                Solo para mayores de 18 años. El juego puede crear adicción.
              </p>
            </div>

            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <p className="text-xs text-muted-foreground">
                © {new Date().getFullYear()} CasinoCO. Todos los derechos reservados.
              </p>
              
              <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-muted-foreground">
                <a href="https://www.coljuegos.gov.co/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  Coljuegos
                </a>
                <span>•</span>
                <a href="https://www.gamblingtherapy.org/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  Gambling Therapy
                </a>
                <span>•</span>
                <a href="https://www.begambleaware.org/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  BeGambleAware
                </a>
                <span>•</span>
                <a href="https://www.fejar.org/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  FEJAR
                </a>
                <span>•</span>
                <a href="https://www.jugadoresanonimos.org/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  Jugadores Anónimos
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
