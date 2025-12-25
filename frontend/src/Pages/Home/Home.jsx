import React from 'react'
import HeroSection from '../../components/HeroSection.jsx';
import About from '../../components/About.jsx';
import Qualities from '../../components/Qualities.jsx';
import Menu from '../../components/Menu.jsx';
import WhoAreWe from '../../components/WhoAreWe.jsx';
import Reservation from '../../components/Reservation.jsx';
import Team from '../../components/Team.jsx';
import Footer from '../../components/Footer.jsx';

function Home() {
  return (
    <>
      <HeroSection/>
      <About/>
      <Qualities/>
      <Menu/>
      <WhoAreWe/>
      <Reservation/>
      <Team/>
      <Footer/>
    </>
  )
}

export default Home
