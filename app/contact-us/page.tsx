import type { Metadata } from "next";
import React from 'react'
import ContactHero from './components/contact-hero'
import TechnicalSupportForm from './components/technical-form'
import Footer from '@/components/shared/footer'
import FloatingWhatsApp from '@/components/shared/floating-whatsapp'

export const metadata: Metadata = {
  title: "Contact us | Soole",
  description:
    "Have a question or need support? Our team is here to help.",
};

const Contactus = () => {
  return (
    <main>
      <ContactHero />
      <TechnicalSupportForm />
      <Footer />
      <FloatingWhatsApp />
    </main>
  )
}

export default Contactus