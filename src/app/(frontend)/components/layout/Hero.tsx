/**
 * Homepage hero section displaying the author portrait, headline, animated `TypingEffect` roles,
 * and primary CTA buttons driven by the `header` Global.
 */

import Image from 'next/image'
import Link from 'next/link'

import { DEFAULT_SITE_SETTINGS } from '@/app/(frontend)/lib/mappers'
import type { HeaderContent, SiteSettingsContent } from '@/app/(frontend)/lib/types'
import { TypingEffect } from '../ui/TypingEffect'

// Ported from the Header component in vTarikhi/components/header.tsx. Markup and typing settings are unchanged.

export type HeroProps = {
  header: HeaderContent
  labels?: SiteSettingsContent['hero']
}

export function Hero({ header, labels = DEFAULT_SITE_SETTINGS.hero }: HeroProps) {
  return (
    <header>
      <div className="container-fluid my-6 mt-0" id="home">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6 py-lg-6 pb-0 pt-lg-0">
              <div className="" style={{ minHeight: 200 }}>
                <h3 className="typed-balancer text-secondary mb-3">{labels.greeting}</h3>
                <h1 className="display-3 mb-3 text-white">{header.sureName}</h1>
                <h2 className="typed-text-output d-inline">
                  <TypingEffect
                    texts={header.professionTexts}
                    typeSpeed={100}
                    deleteSpeed={20}
                    pauseTime={200}
                    infinite={true}
                    color="light"
                    cursorColor="light"
                  />
                </h2>
              </div>
              <div className="d-flex align-items-center pt-lg-4">
                <Link href={header.requestCV} className="btn btn-primary py-3 px-4 me-5">
                  {labels.requestCvLabel}
                </Link>
              </div>
            </div>
            <div className="col-lg-6 order-first order-lg-last pt-lg-5">
              <Image
                className="img-fluid"
                src={header.imageUrl}
                alt={header.sureName}
                width={700}
                height={700}
                priority={true}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
