const LicenseInfo = () => {
  return (
    <section className="py-16 md:py-24 bg-muted/50">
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
                <h3 className="mb-2 text-xl font-bold">Coljuegos</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Coljuegos es la entidad del Estado colombiano encargada de regular, controlar y fiscalizar todas las actividades de juegos de suerte y azar en el país. Todos los casinos online que operan legalmente en Colombia deben contar con una licencia emitida por Coljuegos, lo que garantiza que cumplen con estrictos estándares de seguridad, transparencia y juego responsable.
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
                <h3 className="mb-2 text-xl font-bold">Protección de Datos</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Los casinos autorizados implementan tecnología de encriptación SSL de 128 bits o superior para proteger toda la información personal y financiera de los jugadores. Además, cumplen con las normativas de protección de datos vigentes en Colombia, asegurando la privacidad y confidencialidad de tu información.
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
                <h3 className="mb-2 text-xl font-bold">Juego Justo</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Los juegos ofrecidos por casinos regulados utilizan generadores de números aleatorios (RNG) certificados por laboratorios independientes. Esto asegura que los resultados sean completamente aleatorios e imparciales. Las tasas de retorno al jugador (RTP) son auditadas regularmente para garantizar equidad en todos los juegos.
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
                <p className="font-semibold text-destructive">Importante</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Verifica siempre que el casino en el que juegas cuente con la licencia de Coljuegos vigente. 
                  Solo juega en sitios autorizados para garantizar tu seguridad y la protección de tus fondos.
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
