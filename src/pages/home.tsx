import React from 'react';
import Hero from "../sections/hero";
import Marquee from "../components/marquee";
import Bites from "../sections/bites";
import Wedo from "../sections/wedo";
import Feature from "../sections/feature";
import Segmented from "../sections/segmented";
import Footer from "../sections/footer";
import NavbarComp from '../components/navbar';
import ScrollIcon from "../components/scroll"


function Home() {
  return (
    <main className="w-full min-h-screen overflow-x-clip">
      <header className="w-full">
        <NavbarComp />
      </header>
      <Hero />
      <Marquee text="FYI" speed={20} />
      <Bites />
      <Wedo />
      <Feature />
      <Segmented />
      <Footer />
      <ScrollIcon />
    </main>
  );
}


export default Home;