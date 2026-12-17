import { tip } from '../data/highlights.js';

export default function Tip() {
  return (
    <section className="tip" id="tip">
      <div className="container tip__inner">
        <span className="tip__badge" aria-hidden="true">Tip</span>
        <div>
          <h2>{tip.title}</h2>
          <p>{tip.text}</p>
        </div>
      </div>
    </section>
  );
}
