/** Seed fixture builder for sample professional `experiences` entries. */

import type { Experience } from '@/payload-types'

export const experiencesData = (): Omit<
  Experience,
  'id' | 'createdAt' | 'updatedAt' | '_order'
>[] => [
  {
    title: 'IT Department Manager',
    company: 'Tiryaki İlaç LTD. ŞTİ.',
    date: '2022 - 2023',
  },
  {
    title: 'Chief Technology Officer (CTO)',
    company: 'Proxima Agency LTD.',
    date: '2023.01 - 2023.06',
  },
  {
    title: 'e-Commerce CMS Developer',
    company: 'Cadde10 İnteraktif LTD.',
    date: '2019 - 2022',
  },
  {
    title: 'Web Developer & Manager',
    company: 'ARK Informatic Services',
    date: '2011 - 2019',
  },
]
