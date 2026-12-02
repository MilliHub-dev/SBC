/* Copied from sabiride/src/components/PageHero.jsx (Sabi Ride design). Keep in sync with that file. */
import TopCar from './TopCar.jsx';

/**
 * Header used at the top of every inner page (keeps the white nav readable).
 * `media` goes in a right-hand column; a road with a looping car runs along the bottom.
 */
export default function PageHero({ kicker, title, lede, children, media, tone = 'blue', compact = false }) {
  return (
    <section className={`page-hero page-hero-${tone}${compact ? ' compact' : ''}${media ? ' has-media' : ''}`}>
      <div className="wrap">
        <div className="page-hero-text">
          {kicker && <span className="page-kicker">{kicker}</span>}
          <h1 className="h-display">{title}</h1>
          {lede && <p className="lede">{lede}</p>}
          {children}
        </div>
        {media && <div className="page-hero-media">{media}</div>}
      </div>
      <div className="page-road" aria-hidden="true">
        <TopCar className="road-car" color="var(--navy)" lights />
        <TopCar className="road-car road-car-2" color="var(--white)" />
      </div>
    </section>
  );
}
