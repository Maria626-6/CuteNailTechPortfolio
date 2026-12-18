import type { Metadata } from 'next'
import '../../src/app/(frontend)/styles.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://marshmallowmami.com'),
  title: 'Nail Artist in Batemans Bay, NSW | Marshmallowmami Nails',
  description:
    'Independent nail artist in Batemans Bay, NSW. Book custom gel manicures, acrylic nail sets, and playful nail art in a cozy one-on-one studio.',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/images/marshmallowmami-nail-charm-logo.png',
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Marshmallowmami Nails',
    locale: 'en_AU',
    title: 'Nail Artist in Batemans Bay, NSW | Marshmallowmami Nails',
    description:
      'Independent nail artist in Batemans Bay, NSW. Book custom gel manicures, acrylic nail sets, and playful nail art in a cozy one-on-one studio.',
    images: [
      {
        url: '/images/pink-heart-set.jpg',
        alt: 'Custom pink nail art by Marshmallowmami Nails',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nail Artist in Batemans Bay, NSW | Marshmallowmami Nails',
    description:
      'Custom gel manicures, acrylic nail sets, and playful nail art in Batemans Bay, NSW.',
    images: ['/images/pink-heart-set.jpg'],
  },
}

export default function NetlifyLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
