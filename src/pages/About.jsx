import { AboutHero, TeamSection, ContactSection, Footer } from "../components"

function About() {
  
  return (
    <>
      <div className='w-full max-w-[1440px] m-auto z-20'>
        <AboutHero />
        <TeamSection />
        <ContactSection />        
      </div>
      <Footer />      
    </>
  )
}

export default About