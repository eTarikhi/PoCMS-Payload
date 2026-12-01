/** Registry of Font Awesome icon definitions available to the `Services` icon picker and cell renderer. */

import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { faCode, faCodeBranch, faCropAlt, faLaptopCode } from '@fortawesome/free-solid-svg-icons'

/** The Font Awesome icons the public site maps for services (src/app/(frontend)/components/icons.tsx). */
export const SERVICE_ICONS: Record<string, IconDefinition> = {
  faCode,
  faCropAlt,
  faLaptopCode,
  faCodeBranch,
}
