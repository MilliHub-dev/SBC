/* Copied from sabiride/src/components/TopCar.jsx (Sabi Ride design). Keep in sync with that file. */
import { forwardRef } from 'react';

/**
 * Top-down car, front pointing right (+x), so rotating it by the road's
 * angle makes it face the direction of travel.
 */
const TopCar = forwardRef(function TopCar({ color = 'var(--navy)', lights = false, className = '', style }, ref) {
  return (
    <div ref={ref} className={`top-car${lights ? ' lights' : ''}${className ? ` ${className}` : ''}`} style={style} aria-hidden="true">
      <svg viewBox="0 0 44 24">
        <g fill="#0B1720">
          <rect x="7" y="0.5" width="8" height="4" rx="1.5" />
          <rect x="29" y="0.5" width="8" height="4" rx="1.5" />
          <rect x="7" y="19.5" width="8" height="4" rx="1.5" />
          <rect x="29" y="19.5" width="8" height="4" rx="1.5" />
        </g>
        <rect x="1.5" y="2.5" width="41" height="19" rx="7" fill={color} />
        <path d="M30 5.5 L35.5 7.5 V16.5 L30 18.5 Z" fill="#BFE6FA" />
        <path d="M9.5 6.5 L13 6 V18 L9.5 17.5 Z" fill="#BFE6FA" opacity=".8" />
        <rect x="14" y="5.5" width="15" height="13" rx="3" fill="#fff" fillOpacity=".16" />
        <rect x="40" y="4.5" width="2.5" height="4" rx="1" fill="#FDE68A" />
        <rect x="40" y="15.5" width="2.5" height="4" rx="1" fill="#FDE68A" />
        <rect x="1.5" y="4.5" width="2" height="3.5" rx="1" fill="#F87171" />
        <rect x="1.5" y="16" width="2" height="3.5" rx="1" fill="#F87171" />
      </svg>
    </div>
  );
});

export default TopCar;
