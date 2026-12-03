import type { MouseEvent } from 'react';

import { smoothScrollTo, useScrollVisibility } from '../../utils/scroll';

// Return-to-top circle. .is-visible is set past 100px of scroll.
const ScrollToTop = () => {
  const isVisible = useScrollVisibility(100);

  const handleClick = (e: MouseEvent) => {
    e.preventDefault();
    smoothScrollTo('#section-top', 0); // No offset for top scroll
  };

  return (
    <a
      className={isVisible ? 'button button__return-top is-visible' : 'button button__return-top'}
      href="#section-top"
      onClick={handleClick}
    >
      <span></span>
    </a>
  );
};

export default ScrollToTop;
