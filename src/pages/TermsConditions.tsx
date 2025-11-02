import Header from "@/components/Header";
import Footer from "@/components/Footer";

const TermsConditions = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container py-12 md:py-16">
        <div className="mx-auto max-w-4xl">
          <h1 className="mb-8 text-4xl font-bold">Términos y Condiciones</h1>
          
          <div className="prose prose-slate max-w-none space-y-6 text-muted-foreground">
            <section>
              <h2 className="mb-4 text-2xl font-bold text-foreground">1. Aceptación de Términos</h2>
              <p>
                Al acceder y utilizar CasinoCO, usted acepta estar sujeto a estos términos y condiciones de uso. 
                Si no está de acuerdo con alguna parte de estos términos, le recomendamos no utilizar nuestro sitio web.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-foreground">2. Naturaleza del Servicio</h2>
              <p>
                CasinoCO es un sitio web informativo que proporciona reseñas, comparativas y contenido educativo 
                sobre casinos online que operan legalmente en Colombia. No somos un operador de juegos de azar 
                ni una casa de apuestas. Nuestra función es únicamente informativa y de referencia.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-foreground">3. Enlaces de Afiliados</h2>
              <p>
                Este sitio contiene enlaces de afiliados a casinos online. Cuando usted hace clic en estos enlaces 
                y se registra en un casino, podemos recibir una comisión. Esto no afecta el precio que usted paga 
                ni influye en nuestras recomendaciones, que se basan en criterios objetivos de calidad y seguridad.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-foreground">4. Restricción de Edad</h2>
              <p>
                Este sitio web y los servicios de los casinos referenciados están destinados exclusivamente para 
                personas mayores de 18 años. Al utilizar nuestro sitio, usted confirma que es mayor de edad según 
                la legislación colombiana.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-foreground">5. Exactitud de la Información</h2>
              <p>
                Nos esforzamos por mantener la información actualizada y precisa. Sin embargo, los términos y 
                condiciones de los casinos pueden cambiar sin previo aviso. Recomendamos siempre verificar la 
                información directamente en el sitio web del casino antes de registrarse o realizar cualquier transacción.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-foreground">6. Juego Responsable</h2>
              <p>
                Promovemos activamente el juego responsable. El juego debe ser tratado como una forma de 
                entretenimiento, no como un medio para ganar dinero. Si usted o alguien que conoce tiene 
                problemas con el juego, busque ayuda profesional inmediatamente.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-foreground">7. Limitación de Responsabilidad</h2>
              <p>
                CasinoCO no se hace responsable de las pérdidas, daños o problemas que puedan surgir del uso 
                de los casinos online referenciados en nuestro sitio. Cada usuario es responsable de sus propias 
                decisiones de juego y debe cumplir con las leyes locales aplicables.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-foreground">8. Propiedad Intelectual</h2>
              <p>
                Todo el contenido de este sitio web, incluyendo textos, gráficos, logotipos, imágenes y software, 
                está protegido por derechos de autor y es propiedad de CasinoCO o de sus proveedores de contenido. 
                Está prohibida la reproducción sin autorización expresa.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-foreground">9. Modificaciones</h2>
              <p>
                Nos reservamos el derecho de modificar estos términos y condiciones en cualquier momento. 
                Los cambios entrarán en vigor inmediatamente después de su publicación en el sitio web. 
                Su uso continuado del sitio después de dichos cambios constituye su aceptación de los nuevos términos.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-foreground">10. Legislación Aplicable</h2>
              <p>
                Estos términos y condiciones se rigen por las leyes de la República de Colombia. 
                Cualquier disputa relacionada con estos términos será resuelta en los tribunales competentes de Colombia.
              </p>
            </section>

            <div className="mt-8 rounded-lg border border-muted bg-muted/50 p-6">
              <p className="text-sm">
                <strong>Última actualización:</strong> {new Date().toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TermsConditions;
