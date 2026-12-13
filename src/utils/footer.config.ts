import type { FooterSocial } from '../components/Footer';

// Footer text. The two lines are separated by a line break on narrow screens
// and by a space on wide screens.
export const FOOTER_LINE_ONE = 'Copyright © Nine Lives Ikigai, Inc.';
export const FOOTER_LINE_TWO = 'All rights reserved.';

// Lines shown above the signature, one per line. An empty list shows none.
export const FOOTER_NOTES: readonly string[] = [
  'Nine Lives Ikigai, Inc. is a California nonprofit public benefit corporation. EIN: 42-2634127.',
  'Nine Lives Ikigai, Inc. is recognized as tax-exempt under IRC Section 501(c)(3), effective April 21, 2026. Contributions are tax-deductible under IRC Section 170.',
];

// Social links shown as icons above the notes. Each has a label, an href and an icon
// ('facebook', 'instagram', 'linkedin', 'reddit', 'twitter' or 'youtube'). An empty list shows none.
//   { label: 'Instagram', href: 'https://www.instagram.com/name/', icon: 'instagram' }
export const FOOTER_SOCIAL: readonly FooterSocial[] = [
  { label: 'Instagram', href: 'https://www.instagram.com/ninelivesikigai/', icon: 'instagram' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/nine-lives-ikigai/', icon: 'linkedin' },
];

// The box of the footer the page reserves below its content: 'border' is the footer's whole height,
// with its padding and border; 'content' leaves them out, so the footer overlaps the end of the page
// by its padding and border.
export const FOOTER_RESERVE: 'border' | 'content' = 'content';
