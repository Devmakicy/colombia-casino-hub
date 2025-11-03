import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "¿Es legal jugar en casinos online en Colombia?",
    answer: "Sí, es completamente legal. Colombia regula los juegos de azar a través de Coljuegos, que otorga licencias a operadores que cumplen con los estándares de seguridad y transparencia. Todos los casinos que recomendamos cuentan con las autorizaciones necesarias para operar legalmente en el país."
  },
  {
    question: "¿Cómo puedo depositar dinero de forma segura?",
    answer: "Los casinos autorizados en Colombia ofrecen múltiples métodos de pago seguros, incluyendo tarjetas de crédito y débito, transferencias bancarias, billeteras electrónicas como Nequi o Daviplata, y en algunos casos criptomonedas. Todas las transacciones están protegidas con encriptación de última generación."
  },
  {
    question: "¿Cuánto tiempo tardan los retiros?",
    answer: "Los tiempos de retiro varían según el método elegido y el casino. En general, las billeteras electrónicas son las más rápidas (24-48 horas), mientras que las transferencias bancarias pueden tomar de 3 a 5 días hábiles. Los casinos que recomendamos se caracterizan por procesar los retiros de manera ágil."
  },
  {
    question: "¿Qué son los bonos de bienvenida?",
    answer: "Los bonos de bienvenida son promociones que los casinos ofrecen a nuevos jugadores al registrarse. Pueden incluir dinero extra para jugar, giros gratis en slots, o una combinación de ambos. Es importante leer los términos y condiciones para entender los requisitos de apuesta antes de aceptar cualquier bono."
  },
  {
    question: "¿Cómo sé si un casino es confiable?",
    answer: "Un casino confiable debe tener licencia de Coljuegos para operar en Colombia, usar tecnología de encriptación SSL, ofrecer métodos de pago reconocidos, contar con juegos de proveedores certificados, y tener un buen servicio de atención al cliente. Todos los casinos en nuestra selección cumplen con estos criterios."
  },
  {
    question: "¿Puedo jugar desde mi celular?",
    answer: "Sí, todos los casinos modernos están optimizados para dispositivos móviles. Puedes acceder desde tu navegador o descargar la aplicación del casino si está disponible. La experiencia móvil te permite jugar tus juegos favoritos desde cualquier lugar con conexión a internet."
  }
];

const FAQ = () => {
  return (
    <section className="py-12 md:py-16 bg-muted/50">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Preguntas Frecuentes
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Resolvemos tus dudas sobre casinos online en Colombia
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="border rounded-lg px-6 bg-background"
              >
                <AccordionTrigger className="text-left font-semibold hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
