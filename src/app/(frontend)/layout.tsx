import React from 'react'
import '../styles.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Title Loans Pro - Fast Cash with Your Vehicle Title',
  description: 'Get cash fast with your vehicle title. Same-day funding, flexible terms, and transparent rates. Keep driving your car while you repay.',
}

export default async function FrontendLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
