/**
 * Structural metadata for the 9 jewellery categories, bridal chapters,
 * and editorial gallery. Visible labels come from src/locales/{en,hi}.js.
 *
 * Imagery is editorial/conceptual photography for inspiration only and does
 * not represent specific live shop inventory.
 */
export const CATEGORY_ITEMS = [
  { id: 'gold', image: '/images/cat-gold.jpg' },
  { id: 'silver', image: '/images/cat-silver.jpg' },
  { id: 'bridal', image: '/images/bridal-editorial.jpg' },
  { id: 'kundan', image: '/images/cat-kundan.jpg' },
  { id: 'polki', image: '/images/cat-polki.jpg' },
  { id: 'meenakari', image: '/images/cat-meenakari.jpg' },
  { id: 'temple', image: '/images/cat-temple.jpg' },
  { id: 'traditional', image: '/images/cat-traditional.jpg' },
  { id: 'daily', image: '/images/cat-daily.jpg' },
]

export const BRIDAL_CHAPTER_IMAGES = [
  '/images/bridal-editorial.jpg',
  '/images/cat-kundan.jpg',
  '/images/cat-temple.jpg',
]

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    image: '/images/cat-kundan.jpg',
    span: 'md:col-span-5 md:row-span-2',
    aspect: 'aspect-[3/4] md:aspect-auto md:h-full',
  },
  {
    id: 'gal-2',
    image: '/images/cat-temple.jpg',
    span: 'md:col-span-4',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'gal-3',
    image: '/images/cat-meenakari.jpg',
    span: 'md:col-span-3',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'gal-4',
    image: '/images/cat-polki.jpg',
    span: 'md:col-span-3',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'gal-5',
    image: '/images/cat-daily.jpg',
    span: 'md:col-span-4',
    aspect: 'aspect-[4/3]',
  },
]
