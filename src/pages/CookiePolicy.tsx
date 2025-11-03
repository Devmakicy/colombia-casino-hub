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
              <p className="text-base leading-relaxed">
                Esta Política de Cookies se aplica a todas las páginas y servicios ofrecidos en <strong className="text-foreground">CasinoCO</strong>. Como un sitio que reúne y facilita el acceso a información sobre casinos en línea y plataformas de apuestas legales en Colombia, utilizamos cookies para mejorar tu experiencia, garantizar un funcionamiento óptimo del sitio y personalizar el contenido según tus intereses. Al utilizar nuestro sitio, aceptas el uso de cookies tal como se describe en esta política.
              </p>
              <p className="text-base leading-relaxed mt-4">
                Esta política de cookies puede actualizarse periódicamente para reflejar cambios en la legislación colombiana e internacional, ajustes en nuestras prácticas tecnológicas, o la implementación de nuevos servicios. Te recomendamos revisar esta página regularmente para mantenerte informado sobre posibles modificaciones. Si continúas utilizando el sitio tras una actualización, consideramos que aceptas las condiciones revisadas. Si prefieres no aceptar el uso de cookies, puedes modificar la configuración en tu navegador web o dejar de utilizar nuestro sitio.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-foreground">¿Qué son las Cookies?</h2>
              <p>
                Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo (computadora, tablet o smartphone) cuando visitas un sitio web. Estos archivos contienen información que permite al sitio web recordar tus acciones, preferencias y datos de navegación durante un período determinado, de modo que no tengas que volver a introducirlos cada vez que regreses al sitio o navegues de una página a otra.
              </p>
              <p className="mt-4">
                En <strong className="text-foreground">CasinoCO</strong>, utilizamos cookies para los siguientes fines principales:
              </p>
              <ul className="ml-6 list-disc space-y-2 mt-3">
                <li>Garantizar que el sitio funcione de manera eficaz, segura y sin interrupciones técnicas</li>
                <li>Optimizar la usabilidad, velocidad de carga y rendimiento general de navegación</li>
                <li>Recordar tus preferencias de idioma, región y configuración de privacidad para futuras visitas</li>
                <li>Personalizar el contenido informativo y los anuncios de acuerdo con tus intereses y comportamiento de navegación</li>
                <li>Analizar el tráfico del sitio para comprender qué secciones son más visitadas y mejorar continuamente nuestros servicios</li>
                <li>Rastrear conversiones de enlaces de afiliados hacia casinos online regulados</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-foreground">Tipos de Cookies que Utilizamos</h2>
              <p className="mb-4">
                Usamos diferentes tipos de cookies con distintas finalidades, tiempos de almacenamiento y niveles de necesidad para el funcionamiento del sitio:
              </p>
              
              <div className="ml-4 space-y-6">
                <div>
                  <h3 className="mb-3 text-xl font-semibold text-foreground">1. Cookies de Sesión</h3>
                  <p>
                    Son cookies temporales que se eliminan automáticamente cuando cierras tu navegador. Son esenciales para funcionalidades básicas durante tu navegación activa en el sitio, como mantener tu sesión activa mientras navegas entre diferentes páginas, recordar los elementos que agregaste a favoritos durante tu visita, o mantener la configuración de privacidad que seleccionaste.
                  </p>
                  <p className="mt-3">
                    <strong className="text-foreground">Ejemplos:</strong> Cookies de autenticación temporal, cookies de carrito de preferencias, cookies de idioma de sesión.
                  </p>
                </div>

                <div>
                  <h3 className="mb-3 text-xl font-semibold text-foreground">2. Cookies Persistentes</h3>
                  <p>
                    Permanecen en tu dispositivo durante un período específico (que puede variar desde días hasta años) incluso después de cerrar el navegador. Se utilizan para recordar tus preferencias en visitas posteriores, como tu idioma preferido, si aceptaste o no las cookies anteriormente, o tu última búsqueda de casinos.
                  </p>
                  <p className="mt-3">
                    <strong className="text-foreground">Duración típica:</strong> Entre 30 días y 2 años, dependiendo del propósito específico de cada cookie.
                  </p>
                </div>

                <div>
                  <h3 className="mb-3 text-xl font-semibold text-foreground">3. Cookies Estrictamente Necesarias</h3>
                  <p>
                    Estas cookies son absolutamente esenciales para que el sitio web funcione correctamente y de manera segura. Sin estas cookies, servicios básicos como la navegación segura, el acceso a áreas protegidas del sitio, o el funcionamiento de formularios de contacto no pueden proporcionarse adecuadamente.
                  </p>
                  <p className="mt-3">
                    <strong className="text-foreground">Incluyen:</strong> Cookies de seguridad CSRF (Cross-Site Request Forgery), cookies de balanceo de carga del servidor, cookies de detección de bots y prevención de spam, y cookies para recordar tus preferencias de consentimiento de cookies.
                  </p>
                  <p className="mt-3 text-sm italic">
                    Nota: Estas cookies no pueden ser desactivadas en nuestros sistemas ya que son críticas para el funcionamiento básico del sitio.
                  </p>
                </div>

                <div>
                  <h3 className="mb-3 text-xl font-semibold text-foreground">4. Cookies de Rendimiento y Analíticas</h3>
                  <p>
                    Estas cookies recopilan información anónima y agregada sobre cómo los visitantes utilizan nuestro sitio web. Los datos recopilados incluyen las páginas más visitadas, el tiempo promedio que los usuarios pasan en cada sección, las rutas de navegación más comunes, mensajes de error que puedan aparecer, y la tasa de rebote.
                  </p>
                  <p className="mt-3">
                    Esta información se utiliza exclusivamente para mejorar el funcionamiento del sitio web, optimizar la experiencia del usuario, identificar y solucionar problemas técnicos, y comprender mejor las necesidades de nuestra audiencia. Todos los datos son anónimos y no pueden identificarte personalmente.
                  </p>
                  <p className="mt-3">
                    <strong className="text-foreground">Servicios utilizados:</strong> Google Analytics, Hotjar (mapas de calor), y herramientas propias de análisis de tráfico.
                  </p>
                </div>

                <div>
                  <h3 className="mb-3 text-xl font-semibold text-foreground">5. Cookies de Funcionalidad</h3>
                  <p>
                    Permiten que el sitio web recuerde las elecciones que haces (como tu nombre de usuario si creaste una cuenta, tu región geográfica, o el tema visual que prefieres: claro u oscuro) y proporcionan características mejoradas y más personales.
                  </p>
                  <p className="mt-3">
                    Estas cookies también pueden utilizarse para recordar cambios que hayas hecho en el tamaño del texto, fuentes personalizadas y otras partes de las páginas web que puedes personalizar. La información que estas cookies recopilan puede ser anónima y no pueden rastrear tu actividad de navegación en otros sitios web.
                  </p>
                </div>

                <div>
                  <h3 className="mb-3 text-xl font-semibold text-foreground">6. Cookies de Publicidad y Marketing</h3>
                  <p>
                    Estas cookies se utilizan para mostrar anuncios que son relevantes para ti y tus intereses. También se usan para limitar el número de veces que ves un anuncio, así como para ayudar a medir la efectividad de las campañas publicitarias.
                  </p>
                  <p className="mt-3">
                    Estas cookies recuerdan que has visitado nuestro sitio web y esta información puede compartirse con otras organizaciones, como anunciantes y redes publicitarias. Las cookies de publicidad están frecuentemente vinculadas a la funcionalidad del sitio proporcionada por redes de terceros.
                  </p>
                </div>

                <div>
                  <h3 className="mb-3 text-xl font-semibold text-foreground">7. Cookies de Afiliados</h3>
                  <p>
                    Como sitio de información y comparación de casinos online, utilizamos cookies de afiliados para rastrear las referencias y conversiones cuando los usuarios se registran en los casinos a través de nuestros enlaces recomendados. Esto nos permite recibir una comisión del operador del casino cuando un usuario se registra y juega.
                  </p>
                  <p className="mt-3">
                    <strong className="text-foreground">Información rastreada:</strong> Fecha y hora del clic, casino seleccionado, si completaste el registro, y en algunos casos, si realizaste un depósito. Esta información es esencial para nuestro modelo de negocio y nos permite mantener el sitio gratuito para todos los usuarios.
                  </p>
                  <p className="mt-3 text-sm">
                    <em>Importante:</em> Estas cookies no afectan el precio que pagas ni las condiciones que recibes del casino. Simplemente nos permiten identificar que fuiste referido desde nuestro sitio.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-foreground">Cookies de Terceros</h2>
              <p>
                Además de nuestras propias cookies (cookies de primera parte), también utilizamos varios servicios de terceros que establecen cookies en tu dispositivo en nuestro nombre cuando visitas nuestro sitio. Estos servicios de terceros son proveedores reconocidos y confiables que nos ayudan a operar y mejorar nuestro sitio web.
              </p>
              <p className="mt-4 mb-3">Los principales servicios de terceros que utilizamos incluyen:</p>
              <ul className="ml-6 list-disc space-y-3">
                <li>
                  <strong className="text-foreground">Google Analytics:</strong> Para análisis detallado de tráfico web, comportamiento de usuarios, datos demográficos, y rendimiento de contenido. Google Analytics nos proporciona información valiosa sobre cómo los visitantes interactúan con nuestro sitio.
                </li>
                <li>
                  <strong className="text-foreground">Google Ads y Google Tag Manager:</strong> Para gestión de campañas publicitarias, remarketing, y seguimiento de conversiones de anuncios pagados.
                </li>
                <li>
                  <strong className="text-foreground">Redes de afiliados de casinos:</strong> Para rastrear conversiones, registros y comisiones cuando los usuarios acceden a casinos desde nuestros enlaces. Estas incluyen plataformas como Income Access, NetRefer, y sistemas propietarios de cada casino.
                </li>
                <li>
                  <strong className="text-foreground">Servicios de publicidad programática:</strong> Como DoubleClick, AdSense y otras redes publicitarias para mostrar anuncios relevantes basados en tus intereses y comportamiento de navegación.
                </li>
                <li>
                  <strong className="text-foreground">Plataformas de redes sociales:</strong> Cookies de Facebook Pixel, Twitter Analytics y otras plataformas sociales para medir la efectividad de nuestras campañas en redes sociales y permitir funciones de compartir contenido.
                </li>
                <li>
                  <strong className="text-foreground">Proveedores de CDN (Content Delivery Network):</strong> Como Cloudflare, para mejorar la velocidad de carga del sitio y proporcionar protección contra ataques DDoS.
                </li>
              </ul>
              <p className="mt-4 text-sm italic">
                Cada uno de estos terceros tiene su propia política de privacidad y uso de cookies. Te recomendamos revisar sus políticas si deseas información más detallada sobre cómo utilizan los datos recopilados.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-foreground">Control y Gestión de Cookies</h2>
              <p>
                Tienes pleno derecho y control sobre las cookies que se almacenan en tu dispositivo. Puedes decidir si aceptas o rechazas las cookies en cualquier momento. Existen varias formas de ejercer tus preferencias de cookies:
              </p>
              
              <h3 className="mt-6 mb-3 text-lg font-semibold text-foreground">Configuración del Navegador</h3>
              <p>
                Puedes modificar la configuración de tu navegador web para aceptar o rechazar cookies automáticamente, o para que te notifique cada vez que un sitio web intente colocar una cookie en tu dispositivo. La mayoría de los navegadores web aceptan cookies automáticamente de forma predeterminada, pero generalmente puedes modificar esta configuración según tus preferencias.
              </p>
              <p className="mt-3 mb-3">A continuación, te indicamos cómo gestionar las cookies en los navegadores más populares:</p>
              <ul className="ml-6 list-disc space-y-2">
                <li><strong className="text-foreground">Google Chrome:</strong> Configuración → Privacidad y seguridad → Cookies y otros datos de sitios</li>
                <li><strong className="text-foreground">Mozilla Firefox:</strong> Opciones → Privacidad y seguridad → Cookies y datos del sitio</li>
                <li><strong className="text-foreground">Safari:</strong> Preferencias → Privacidad → Cookies y datos de sitios web</li>
                <li><strong className="text-foreground">Microsoft Edge:</strong> Configuración → Privacidad, búsqueda y servicios → Cookies y permisos del sitio</li>
                <li><strong className="text-foreground">Opera:</strong> Configuración → Privacidad y seguridad → Cookies y otros datos del sitio</li>
              </ul>

              <h3 className="mt-6 mb-3 text-lg font-semibold text-foreground">Opciones de Gestión de Cookies</h3>
              <p className="mb-3">La mayoría de los navegadores te permiten:</p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Ver qué cookies tienes almacenadas y eliminarlas de forma individual o en bloque</li>
                <li>Bloquear cookies de terceros mientras aceptas cookies de primera parte</li>
                <li>Bloquear cookies de sitios web específicos que determines</li>
                <li>Bloquear todas las cookies de todos los sitios (no recomendado, ya que muchos sitios no funcionarán correctamente)</li>
                <li>Eliminar todas las cookies automáticamente cuando cierres el navegador</li>
                <li>Configurar excepciones para sitios de confianza</li>
              </ul>

              <h3 className="mt-6 mb-3 text-lg font-semibold text-foreground">Consecuencias de Rechazar Cookies</h3>
              <p>
                Ten en cuenta que si decides rechazar o eliminar las cookies, es posible que no puedas utilizar todas las funcionalidades de nuestro sitio web de manera óptima. Algunas consecuencias de bloquear cookies incluyen:
              </p>
              <ul className="ml-6 list-disc space-y-2 mt-3">
                <li>No podremos recordar tus preferencias de idioma o región</li>
                <li>Es posible que tengas que volver a aceptar nuestra política de cookies cada vez que visites el sitio</li>
                <li>Algunas funcionalidades interactivas pueden no funcionar correctamente</li>
                <li>No podremos personalizar el contenido según tus intereses</li>
                <li>Los formularios y funciones de contacto pueden presentar problemas</li>
              </ul>

              <h3 className="mt-6 mb-3 text-lg font-semibold text-foreground">Herramientas de Exclusión de Publicidad</h3>
              <p>
                Si deseas optar por no participar en la publicidad basada en intereses, pero seguir recibiendo publicidad genérica, puedes utilizar las siguientes herramientas:
              </p>
              <ul className="ml-6 list-disc space-y-2 mt-3">
                <li><strong className="text-foreground">Your Online Choices:</strong> <a href="http://www.youronlinechoices.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">www.youronlinechoices.com</a></li>
                <li><strong className="text-foreground">Network Advertising Initiative:</strong> <a href="http://www.networkadvertising.org/choices/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">www.networkadvertising.org/choices</a></li>
                <li><strong className="text-foreground">Digital Advertising Alliance:</strong> <a href="http://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">www.aboutads.info/choices</a></li>
                <li><strong className="text-foreground">Google Ads Settings:</strong> Para controlar la publicidad personalizada de Google</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-foreground">Cookies y Dispositivos Móviles</h2>
              <p>
                Si accedes a nuestro sitio web desde un dispositivo móvil (smartphone o tablet), también se utilizarán cookies similares a las descritas anteriormente. Los navegadores móviles también te permiten controlar las cookies a través de su configuración.
              </p>
              <p className="mt-3">
                Adicionalmente, los sistemas operativos móviles (iOS y Android) ofrecen configuraciones de privacidad a nivel del sistema que te permiten limitar el seguimiento publicitario:
              </p>
              <ul className="ml-6 list-disc space-y-2 mt-3">
                <li><strong className="text-foreground">iOS (iPhone/iPad):</strong> Configuración → Privacidad → Publicidad → Limitar seguimiento de anuncios</li>
                <li><strong className="text-foreground">Android:</strong> Configuración → Google → Anuncios → Inhabilitar la personalización de anuncios</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-foreground">Cambios en esta Política de Cookies</h2>
              <p>
                Podemos actualizar esta Política de Cookies periódicamente para reflejar cambios en las cookies que utilizamos, modificaciones en la legislación de protección de datos de Colombia o la Unión Europea (GDPR), ajustes en nuestras prácticas de privacidad, o por otras razones operativas, legales o reglamentarias.
              </p>
              <p className="mt-4">
                Cualquier cambio en esta política será publicado en esta página con una fecha de actualización revisada. Los cambios sustanciales serán notificados mediante un aviso destacado en nuestro sitio web. Te recomendamos que revises esta página periódicamente para mantenerte informado sobre nuestro uso de cookies y tecnologías relacionadas.
              </p>
              <p className="mt-4">
                Si continúas utilizando nuestro sitio web después de que se publiquen cambios en esta Política de Cookies, consideraremos que has aceptado dichos cambios.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-foreground">Más Información y Contacto</h2>
              <p>
                Si tienes alguna pregunta, duda o inquietud sobre nuestra Política de Cookies, sobre cómo utilizamos las cookies en nuestro sitio web, o sobre tus derechos de privacidad, puedes contactarnos a través de nuestra página de contacto.
              </p>
              <p className="mt-4">
                Nuestro equipo estará encantado de proporcionarte información adicional, aclarar cualquier aspecto de esta política, o ayudarte a configurar tus preferencias de cookies. Nos comprometemos a responder a todas las consultas en un plazo máximo de 48 horas hábiles.
              </p>
              <p className="mt-4">
                También puedes encontrar información adicional sobre cookies y privacidad en línea en los siguientes recursos oficiales:
              </p>
              <ul className="ml-6 list-disc space-y-2 mt-3">
                <li><strong className="text-foreground">Superintendencia de Industria y Comercio (SIC):</strong> Entidad colombiana encargada de la protección de datos personales</li>
                <li><strong className="text-foreground">AllAboutCookies.org:</strong> Recurso independiente sobre cookies y privacidad</li>
                <li><strong className="text-foreground">ICO (Information Commissioner Office):</strong> Guías sobre cookies del regulador británico</li>
              </ul>
            </section>

            <div className="mt-8 rounded-lg border-2 border-primary/20 bg-primary/5 p-6">
              <h3 className="text-lg font-bold text-foreground mb-3">Resumen de Puntos Clave</h3>
              <ul className="space-y-2 text-sm">
                <li>✓ Utilizamos cookies para mejorar tu experiencia de navegación y personalizar contenido</li>
                <li>✓ Puedes controlar y gestionar las cookies a través de la configuración de tu navegador</li>
                <li>✓ Algunas cookies son esenciales para el funcionamiento básico del sitio</li>
                <li>✓ Trabajamos con servicios de terceros de confianza que también utilizan cookies</li>
                <li>✓ Respetamos tu privacidad y cumplimos con la legislación colombiana de protección de datos</li>
                <li>✓ Esta política puede actualizarse periódicamente para reflejar cambios</li>
              </ul>
            </div>

            <div className="mt-8 rounded-lg border border-muted bg-muted/50 p-6">
              <p className="text-sm">
                <strong>Última actualización:</strong> {new Date().toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
              <p className="text-sm mt-2">
                <strong>Versión:</strong> 2.0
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
