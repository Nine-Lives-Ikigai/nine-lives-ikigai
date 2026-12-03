import type { ComponentPropsWithoutRef } from 'react';

interface PageSectionProps extends Omit<ComponentPropsWithoutRef<'section'>, 'className'> {
  variant?: 'hero' | 'primary';
  center?: boolean;
}

// Complete class strings, so each variant class appears in markup (12.4).
const SECTION_CLASSES = {
  hero: 'section section--hero',
  primary: 'section section--primary',
} as const;

const PageSection = ({ variant, center = true, children, ...rest }: PageSectionProps) => (
  <section className={variant ? SECTION_CLASSES[variant] : 'section'} {...rest}>
    <div className={center ? 'section__content center' : 'section__content'}>{children}</div>
  </section>
);

export default PageSection;