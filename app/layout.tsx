import './globals.css'
import { agrandir } from './fonts'
import type { ReactNode } from 'react'

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en">
      <body className={agrandir.className}>
        {children}
      </body>
    </html>
  )
}
