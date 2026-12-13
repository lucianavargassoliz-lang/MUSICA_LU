import LogoHero from "./LogoHero";

export default function HeroInicio() {
  return (
    <section className="hero" aria-labelledby="hero-titulo">
      <div className="hero-texto">
        <p className="hero-intro">
          Aquí es donde la música empieza: tu estudio musical digital, tienda y lab todo en uno.
        </p>
        <h1 id="hero-titulo" className="hero-titulo">
          Encuentra el equipo de tus sueños
        </h1>
      </div>

      <LogoHero />
    </section>
  );
}
