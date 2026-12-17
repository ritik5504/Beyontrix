import HighlightCard from './HighlightCard.jsx';
import { highlights } from '../data/highlights.js';

export default function Highlights() {
  return (
    <section className="section" id="highlights">
      <div className="container">
        <h2>Your weekend, sorted</h2>
        <p className="section__intro">Start with the fort, wander the old city, end with a sunset.</p>
        {highlights.map((item, i) => (
          <HighlightCard key={item.id} item={item} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
