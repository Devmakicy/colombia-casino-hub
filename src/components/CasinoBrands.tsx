import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useState } from "react";
import yajuegoLogo from "@/assets/yajuego-logo.jpg";
import bwinLogo from "@/assets/bwin-logo.jpg";
import stakeLogo from "@/assets/stake-logo.jpg";

const brands = [
  {
    name: "YaJuego",
    logo: yajuegoLogo,
    description: "Bono de bienvenida exclusivo para nuevos jugadores",
    baseUrl: "https://sports.yajuego.co/Mobile/registration?btag=a_37b_4d_450540394&s1=promocode",
    features: ["Apuestas deportivas", "Casino en vivo", "Bonos diarios"],
    rating: "4.8/5"
  },
  {
    name: "BWIN",
    logo: bwinLogo,
    description: "Marca reconocida mundialmente con gran variedad de juegos",
    baseUrl: "https://promo.bwin.co/es/promo/p/sports/bono-bienvenida?wm=5191311t",
    features: ["Casino premium", "Deportes en vivo", "Retiros rápidos"],
    rating: "4.7/5"
  },
  {
    name: "Stake",
    logo: stakeLogo,
    description: "Plataforma innovadora con criptomonedas y bonos atractivos",
    baseUrl: "https://stake.com.co/es/bienvenida?c=KdmjpFod",
    features: ["Cripto friendly", "Slots exclusivos", "Cashback semanal"],
    rating: "4.9/5"
  }
];

const CasinoBrands = () => {
  const [gclidParam, setGclidParam] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const gclid = params.get('gclid');
    if (gclid) {
      setGclidParam(`&gclid=${encodeURIComponent(gclid)}`);
    }
  }, []);

  const getAffiliateUrl = (baseUrl: string) => {
    return `${baseUrl}${gclidParam}`;
  };

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Top 3 Casinos en Colombia
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Selección de las mejores plataformas verificadas y autorizadas para jugar de forma segura
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {brands.map((brand, index) => (
            <Card key={brand.name} className="relative overflow-hidden border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
              <div className="absolute right-4 top-4 rounded-full bg-gradient-gold px-3 py-1">
                <span className="text-xs font-bold text-background">#{index + 1}</span>
              </div>
              
              <CardHeader>
                <div className="mb-4 flex h-20 items-center justify-center">
                  <img 
                    src={brand.logo} 
                    alt={brand.name}
                    className="max-h-full w-auto object-contain"
                  />
                </div>
                <CardDescription className="text-base">{brand.description}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                  <svg className="h-5 w-5 text-warning" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="font-semibold">{brand.rating}</span>
                </div>

                <ul className="space-y-2">
                  {brand.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <svg className="h-4 w-4 text-success" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                        <path d="M5 13l4 4L19 7"></path>
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Button 
                  asChild 
                  className="w-full bg-gradient-green hover:opacity-90 transition-opacity"
                  size="lg"
                >
                  <a 
                    href={getAffiliateUrl(brand.baseUrl)} 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    Jugar Ahora
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            * Aplican términos y condiciones. Juega de forma responsable.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CasinoBrands;
