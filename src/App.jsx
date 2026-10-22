import { useEffect, useState } from "react";
import Hero from "./components/Hero";
import Biography from "./components/Biography";
import EducationCareer from "./components/EducationCareer";
import Struggles from "./components/Struggles";
import ResearchNobel from "./components/ResearchNobel";
import Gallery from "./components/Gallery";
import Books from "./components/Book";
import AwardsHonors from "./components/AwardsHonors";
import BottomTicker from "./components/BottomTicker";
import References from "./components/References";
import SiteMap from "./components/SiteMap";
import './App.css';

function App() {
  const [siteData, setSiteData] = useState({
    hero: null,
    biography: null,
    educationCareer: [],
    struggles: null,
    research: null,
    awards: null,
    gallery: null,
    books: null,
    references: null,
    siteMap: null,
    ticker: null,
  });

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}json/db.json`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Unable to load site data');
        }

        return response.json();
      })
      .then((data) => setSiteData(data))
      .catch((error) => {
        console.error(error);
      });
  }, []);

  return (
    <>
      <Hero content={siteData.hero} />
      <Biography content={siteData.biography} />
      <EducationCareer chapters={siteData.educationCareer} />
      <Struggles content={siteData.struggles} />
      <ResearchNobel content={siteData.research} />
      <AwardsHonors content={siteData.awards} />
      <Gallery content={siteData.gallery} />
      <Books content={siteData.books} />
      <References content={siteData.references} />
      <SiteMap content={siteData.siteMap} />
      <BottomTicker content={siteData.ticker} />
    </>
  );
}

export default App
