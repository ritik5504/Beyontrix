import { useState } from 'react';
import useReveal from '../hooks/useReveal.js';

export default function HighlightCard({ item, flip }) {
  const [ref, visible] = useReveal();
  const [broken, setBroken] = useState(false);

  return (
    <article
      ref={ref}
      className={`card reveal${flip ? ' card--flip' : ''}${visible ? ' visible' : ''}`}
    >
      <div className="card__media">
        {!broken && (
          <img
            src={`${import.meta.env.BASE_URL}img/${item.image}`}
            alt={item.alt}
            loading="lazy"
            onError={() => setBroken(true)}
          />
        )}
      </div>
      <div className="card__body">
        <span className="card__tag">{item.tag}</span>
        <h3>{item.title}</h3>
        <p>{item.text}</p>
      </div>
    </article>
  );
}
