import Header from "@/components/Header";
import Footer from "@/components/Footer";

const CookiePolicy = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container py-12 md:py-16">
        <div className="mx-auto max-w-4xl">
          <h1 className="mb-8 text-4xl font-bold">Política de Cookies</h1>
          
          <div className="prose prose-slate max-w-none space-y-6 text-muted-foreground">
            <section>
              <h2 className="mb-4 text-2xl font-bold text-foreground">¿Qué son las cookies?</h2>
              <p>
                Las cookies son pequeños archivos de texto que los sitios web colocan en su dispositivo cuando 
                los visita. Se utilizan ampliamente para hacer que los sitios web funcionen de manera más eficiente, 
                así como para proporcionar información a los propietarios del sitio.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-foreground">¿Cómo utilizamos las cookies?</h2>
              <p>
                CasinoCO utiliza cookies para mejorar su experiencia de navegación y analizar el uso de nuestro sitio web. 
                Las cookies nos ayudan a entender cómo los visitantes interactúan con nuestro contenido y nos permiten 
                optimizar nuestros servicios.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-foreground">Tipos de cookies que utilizamos</h2>
              
              <div className="ml-4 space-y-4">
                <div>
                  <h3 className="mb-2 text-xl font-semibold text-foreground">Cookies Estrictamente Necesarias</h3>
                  <p>
                    Estas cookies son esenciales para que el sitio web funcione correctamente. Sin estas cookies, 
                    ciertos servicios no pueden proporcionarse. Incluyen cookies para recordar sus preferencias 
                    de privacidad y mantener la seguridad del sitio.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 text-xl font-semibold text-foreground">Cookies de Rendimiento</h3>
                  <p>
                    Estas cookies recopilan información sobre cómo los visitantes utilizan nuestro sitio web, 
                    como las páginas más visitadas o los mensajes de error. Esta información se utiliza únicamente 
                    para mejorar el funcionamiento del sitio web.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 text-xl font-semibold text-foreground">Cookies de Funcionalidad</h3>
                  <p>
                    Estas cookies permiten que el sitio web recuerde las elecciones que hace (como su nombre de usuario 
                    o región) y proporcionan características mejoradas y más personales.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 text-xl font-semibold text-foreground">Cookies de Publicidad y Afiliados</h3>
                  <p>
                    Utilizamos cookies de afiliados para rastrear las referencias a casinos online. Esto nos permite 
                    recibir comisiones cuando los usuarios se registran en los casinos a través de nuestros enlaces. 
                    También podemos utilizar cookies de terceros para mostrar anuncios relevantes.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-foreground">Cookies de Terceros</h2>
              <p>
                Además de nuestras propias cookies, también utilizamos varios servicios de terceros que establecen 
                cookies en su dispositivo en nuestro nombre. Estos incluyen:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Google Analytics - para análisis de tráfico web</li>
                <li>Redes de afiliados - para rastrear conversiones y comisiones</li>
                <li>Servicios de publicidad - para mostrar anuncios relevantes</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-foreground">Control de Cookies</h2>
              <p>
                Usted tiene derecho a decidir si acepta o rechaza las cookies. Puede ejercer sus preferencias 
                de cookies modificando la configuración de su navegador web. La mayoría de los navegadores web 
                aceptan cookies automáticamente, pero generalmente puede modificar la configuración de su navegador 
                para rechazar cookies si lo prefiere.
              </p>
              <p className="mt-4">
                Tenga en cuenta que si elige rechazar las cookies, es posible que no pueda utilizar todas las 
                funcionalidades de nuestro sitio web.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-foreground">Cómo administrar las cookies</h2>
              <p>
                La mayoría de los navegadores le permiten:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Ver qué cookies tiene y eliminarlas individualmente</li>
                <li>Bloquear cookies de terceros</li>
                <li>Bloquear cookies de sitios específicos</li>
                <li>Bloquear todas las cookies</li>
                <li>Eliminar todas las cookies cuando cierre el navegador</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-foreground">Cambios en esta Política</h2>
              <p>
                Podemos actualizar esta Política de Cookies de vez en cuando para reflejar cambios en las cookies 
                que utilizamos o por otras razones operativas, legales o reglamentarias. Le recomendamos que 
                revise esta página periódicamente para mantenerse informado sobre nuestro uso de cookies.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-foreground">Más Información</h2>
              <p>
                Si tiene alguna pregunta sobre nuestra Política de Cookies, puede contactarnos a través de 
                nuestra página de contacto. Estaremos encantados de proporcionarle más información sobre 
                cómo utilizamos las cookies en nuestro sitio web.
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

export default CookiePolicy;
