'use client'

import type { ReactNode } from 'react'
import styles from './button.module.css'

export function ClientButton(props: {
  id: string
  className?: string
  children: ReactNode
}) {
  return (
    <p id={props.id} className={`${styles.primary} ${props.className ?? ''}`}>
      {props.children}
    </p>
  )
}
