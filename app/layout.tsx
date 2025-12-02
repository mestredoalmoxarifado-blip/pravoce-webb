import '../styles/globals.css'
import React from 'react'

export const metadata = {
  title: 'Pra Você',
  description: 'Lembranças e legendas'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Libre+Baskerville&display=swap" rel="stylesheet" />
        <style>{` :root{ --serif: 'Linux Libertine Display G', 'Libre Baskerville', serif; } `}</style>
      </head>
      <body>{children}</body>
    </html>
  )
}
