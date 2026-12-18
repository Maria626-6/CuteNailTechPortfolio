import type { Metadata } from 'next'
import BookPage from '../../../src/app/(frontend)/book/page'

const title = 'Book an appointment | Marshmallowmami Nails'
const description =
  'Book a gel manicure, acrylic nail set, or custom nail art appointment with Marshmallowmami Nails in Batemans Bay, NSW.'

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/book/',
  },
  openGraph: {
    type: 'website',
    url: '/book/',
    siteName: 'Marshmallowmami Nails',
    locale: 'en_AU',
    title,
    description,
    images: [
      {
        url: '/images/pink-heart-set.jpg',
        alt: 'Custom nail art by Marshmallowmami Nails',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/images/pink-heart-set.jpg'],
  },
}

export default BookPage
