import { ageLabel, type CatListing } from '../utils/cat';

interface CatCardProps {
  cat: CatListing;
  isBonded?: boolean;
  /** Heading level of the cat's name: h2 under a page's h1, h3 under an h2. */
  headingLevel?: 'h2' | 'h3';
}

const CatCard = ({ cat, isBonded = false, headingLevel: Heading = 'h3' }: CatCardProps) => (
  <div className="cat-card flex__small--12 flex__large--4">
    <a href={`/adopt/${cat.id}`}>
      <img src={cat.hero} alt={cat.name} className="cat-card__image" />
    </a>
    <div className="cat-card__body">
      <Heading className="cat-card__name">{cat.name}</Heading>
      <p className="cat-card__meta">
        {ageLabel(cat)} &middot; {cat.sex} {isBonded && <>&middot; Bonded Pair</>}
      </p>
      <p className="cat-card__description">{cat.blurb}</p>
      <a href={`/adopt/${cat.id}`} className="button">
        Meet {cat.name}
      </a>
    </div>
  </div>
);

export default CatCard;