// src/utils/cat.ts

export interface CatImage {
  image: string;
}

export interface CatListing {
  id: string;
  name: string;
  nickname: string;
  secret: string;
  // The lead/hero photo for the cat. In practice this is sometimes also the
  // first entry in `images` (a duplicate) and sometimes a photo that only
  // exists here — CatGallery handles both cases without showing a duplicate.
  hero: string;
  images: CatImage[];
  sex: 'Male' | 'Female';
  age: 'Kitten' | 'Adult' | 'Senior';
  dob: string;
  blurb: string;
  bonded: string;
  temperament: string;
  neutered: true;
  breed: string;
  color: string;
  coat: string;
}

// The age as years and months counted from a "YYYY/MM/DD" date of birth to `now`; empty when the
// date is not a real one, such as the "YYYY/MM/DD" placeholder.
const formatAge = (dob: string, now: Date = new Date()): string => {
  const match = /^(\d{4})\/(\d{2})\/(\d{2})$/.exec(dob);
  if (!match) return '';
  const [year, month, day] = match.slice(1).map(Number);
  let total = (now.getFullYear() - year) * 12 + (now.getMonth() + 1 - month);
  if (now.getDate() < day) total -= 1;
  if (total < 0) return '';
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts: string[] = [];
  if (years > 0) parts.push(`${years} ${years === 1 ? 'year' : 'years'}`);
  if (months > 0) parts.push(`${months} ${months === 1 ? 'month' : 'months'}`);
  return parts.length > 0 ? parts.join(' ') : 'Under 1 month';
};

// The age group with the age in years and months: "Adult (1 year 9 months)".
export const ageLabel = (cat: Pick<CatListing, 'age' | 'dob'>): string => {
  const age = formatAge(cat.dob);
  return age ? `${cat.age} (${age})` : cat.age;
};
