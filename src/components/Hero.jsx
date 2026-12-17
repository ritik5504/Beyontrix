// The photo is layered under a terracotta overlay; if hero.jpg is missing, the gradient still looks fine.
const heroImage = `${import.meta.env.BASE_URL}img/hero.jpg`;
const heroBackground = [
  'linear-gradient(160deg, rgba(60, 20, 10, .55), rgba(194, 70, 43, .55))',
  `url("${heroImage}")`,
  'linear-gradient(160deg, #c2462b, #e8895a)',
].join(', ');

export default function Hero() {
  return (
    <section className="hero" style={{ backgroundImage: heroBackground }}>
      <div className="hero__inner">
        <p className="eyebrow">For first-time weekend travellers</p>
        <h1>Two days. One pink city. Zero stress.</h1>
        <p className="lead">
          Jaipur packs forts, palaces and street food into a weekend. Here are the three places worth your time.
        </p>
        <a className="btn" href="#highlights">See the highlights</a>
      </div>
    </section>
  );
}
