'use client'

import { ClientButton } from './client-button'
import styles from './banner.module.css'

export function ClientBanner() {
  return (
    <ClientButton id="home" className={styles.override}>
      home
    </ClientButton>
  )
}
