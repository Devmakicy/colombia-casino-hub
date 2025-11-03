const LicenseInfo = () => {
  return (
    <section className="py-12 md:py-16 bg-muted/50">
      <div className="container">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Licencias y Regulación
            </h2>
            <p className="text-lg text-muted-foreground">
              Seguridad y legalidad garantizadas
            </p>
          </div>

          <div className="space-y-6 rounded-xl border bg-background p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-success/10">
                <svg className="h-6 w-6 text-success" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="mb-2 text-xl font-bold">Coljuegos - Regulación Oficial</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Coljuegos es la entidad del Estado colombiano encargada de regular, controlar y fiscalizar todas las actividades de juegos de suerte y azar en el país desde 2001. Esta institución adscrita al Ministerio de Hacienda y Crédito Público tiene como misión garantizar que los operadores cumplan con rigurosos estándares de seguridad, transparencia y protección al jugador.
                </p>
                <p className="text-muted-foreground leading-relaxed mt-3">
                  Todos los casinos online que operan legalmente en Colombia deben obtener y mantener vigente una licencia emitida por Coljuegos. El proceso de licenciamiento incluye exhaustivas auditorías financieras, verificaciones de sistemas de seguridad, comprobación de juego justo mediante laboratorios independientes, y cumplimiento de políticas de juego responsable. Las plataformas autorizadas deben renovar su licencia periódicamente y someterse a inspecciones regulares.
                </p>
                <p className="text-muted-foreground leading-relaxed mt-3">
                  Además, Coljuegos supervisa que los operadores destinen parte de sus ingresos a programas sociales de salud, lo que convierte al juego regulado en una contribución al bienestar de la sociedad colombiana. La entidad también mantiene un registro público de operadores autorizados que los jugadores pueden consultar en cualquier momento.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <svg className="h-6 w-6 text-primary" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="mb-2 text-xl font-bold">Protección de Datos y Seguridad</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Los casinos autorizados en Colombia implementan los más altos estándares de seguridad digital para proteger la información personal y financiera de sus usuarios. Utilizan tecnología de encriptación SSL (Secure Socket Layer) de 256 bits, el mismo nivel de seguridad empleado por instituciones bancarias y entidades gubernamentales a nivel mundial.
                </p>
                <p className="text-muted-foreground leading-relaxed mt-3">
                  Además del cifrado de datos, las plataformas cumplen estrictamente con la Ley 1581 de 2012 de Protección de Datos Personales de Colombia y el Decreto 1377 de 2013. Esto significa que tus datos personales solo pueden ser utilizados para los fines expresamente autorizados por ti, y las empresas están obligadas a implementar medidas de seguridad administrativa, física y técnica para evitar accesos no autorizados, pérdida, alteración o robo de información.
                </p>
                <p className="text-muted-foreground leading-relaxed mt-3">
                  Los sistemas de pago integrados en casinos regulados cumplen con el estándar PCI DSS (Payment Card Industry Data Security Standard), garantizando que toda transacción financiera sea procesada de manera segura. Las plataformas también implementan autenticación de dos factores (2FA) y sistemas de detección de fraudes para prevenir actividades sospechosas.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-warning/10">
                <svg className="h-6 w-6 text-warning" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="mb-2 text-xl font-bold">Juego Justo y Transparencia</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Los casinos regulados por Coljuegos están obligados a utilizar generadores de números aleatorios (RNG - Random Number Generator) certificados por laboratorios independientes reconocidos internacionalmente como eCOGRA, iTech Labs, GLI (Gaming Laboratories International) o BMM Testlabs. Estos sistemas garantizan que cada resultado de juego sea completamente aleatorio, impredecible e imposible de manipular.
                </p>
                <p className="text-muted-foreground leading-relaxed mt-3">
                  Las tasas de retorno al jugador (RTP - Return to Player) de todos los juegos deben ser auditadas y publicadas de manera transparente. La mayoría de slots regulados tienen un RTP entre 94% y 98%, mientras que juegos de mesa como blackjack pueden superar el 99% con estrategia óptima. Estas tasas son verificadas mensualmente por auditores externos.
                </p>
                <p className="text-muted-foreground leading-relaxed mt-3">
                  Adicionalmente, los casinos autorizados deben mantener fondos de jugadores en cuentas bancarias segregadas, separadas de las cuentas operativas de la empresa. Esto asegura que tu dinero esté protegido incluso si el operador enfrenta dificultades financieras. También están obligados a procesar retiros en plazos establecidos y justificar cualquier demora.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-lg border border-destructive/30 bg-destructive/5 p-6">
            <div className="flex items-start gap-3">
              <svg className="mt-1 h-5 w-5 shrink-0 text-destructive" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <div>
                <p className="font-semibold text-destructive">Importante - Verifica Siempre la Licencia</p>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  Antes de registrarte en cualquier casino online, verifica siempre que cuente con una licencia vigente emitida por Coljuegos. Esta información debe estar claramente visible en el pie de página del sitio web del casino, generalmente acompañada del número de resolución de la licencia.
                </p>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  Puedes consultar el listado oficial de operadores autorizados en el sitio web de Coljuegos (www.coljuegos.gov.co). Nunca juegues en sitios web que no cuenten con autorización legal, ya que estos no ofrecen ninguna protección a tus datos personales, tu dinero ni garantizan juego limpio. Los casinos no autorizados operan al margen de la ley y no están sujetos a supervisión alguna.
                </p>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  Además, jugar en plataformas no autorizadas puede exponerte a riesgos de fraude, robo de identidad, manipulación de resultados y lavado de dinero. Solo los casinos con licencia de Coljuegos tienen la obligación legal de proteger tus fondos, procesar retiros de manera justa y ofrecer soporte en caso de disputas. Tu seguridad y la protección de tus fondos dependen de esta verificación.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LicenseInfo;
