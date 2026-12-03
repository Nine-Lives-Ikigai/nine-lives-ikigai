import type { Ref } from 'react';

import { footerData } from '../../utils/data';

const socialLinks = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/ninelivesikigai/',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.25-3.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/nine-lives-ikigai/',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <circle cx="6" cy="5.5" r="2" />
        <rect x="4" y="9" width="4" height="11" />
        <path d="M10 9h3.8v1.6c.5-.9 1.7-1.9 3.6-1.9 3.8 0 4.6 2.5 4.6 5.7V20h-4v-5.2c0-1.2 0-2.8-1.7-2.8-1.8 0-2.1 1.3-2.1 2.7V20H10z" />
      </svg>
    ),
  },
];

const Footer = ({ ref }: { ref?: Ref<HTMLDivElement> }) => {
  const { legalLine, taxExemptStatusNote, copyright, rights } = footerData;

  return (
    <div className="footer-container" ref={ref}>
      <div className="footer-controls">
        <ul className="social-icon__container">
          {socialLinks.map(({ label, href, icon }) => (
            <li className="social-icon" key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                {icon}
              </a>
            </li>
          ))}
        </ul>
        {(legalLine || taxExemptStatusNote) && (
          <span className="footer-signature">
            {legalLine}
            {legalLine && taxExemptStatusNote && <br/>}
            {taxExemptStatusNote}
          </span>
        )}
         <br/>
        <span className="footer-signature">
          {copyright}
          <br className="mobile-only" />
          <span className="hide-on-mobile__inline">&nbsp;</span>
          {rights}
        </span>
      </div>
    </div>
  );
};

export default Footer;
