import React from 'react';
import { Hero } from '../components';
import { Industries } from '../components';
import { Products } from '../components';
import { Blogs } from '../components';
import { ContactSection } from '../components';
import { Footer } from '../components';

export default function Home() {
  return (
    <>
      <div className='w-full max-w-[1440px] m-auto z-20'>
        <Hero />
        <section id="industries">
          <Industries />
        </section>

        <section id="products">
          <Products />
        </section>

        <section id="blogs">
          <Blogs />
        </section>

        <section id="contact">
          <ContactSection />
        </section>        
      </div>
      <Footer />
    </>
  )
}