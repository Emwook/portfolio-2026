import Navbar from './components/NavBar';
import ScrollWrapper from './components/ScrollWrapper';
import Hero from './components/Hero';
import Work from './components/Work';
import Footer from './components/Footer';
import { client } from '@/sanity/lib/client';
import { groq } from 'next-sanity';
import BackgroundShapes from './components/BackgroundShape';
import CurrentFocus from './components/CurrentFocus';

export default async function Home() {
  const [projects, focusAreas, heroFromSanity] = await Promise.all([
    client.fetch(groq`*[_type == "project" && pinned == true] | order(orderRank asc)`),
    client.fetch(groq`*[_type == "focusArea"] | order(_createdAt asc) {
      _id, title, description, pinnedProjects[]->{ _id, title, link }
    }`),
    client.fetch(groq`*[_type == "hero"][0]`) 
  ]);

  const hero = heroFromSanity || {
    heading: "Lorem ipsum",
    subheading: "dolor sit amet consectetur adipisicing elit.",
    ctaButtons: [
      { label: "View Projects", link: "#work", style: "Primary (Black)" },
      { label: "GitHub", link: "https://github.com", style: "Secondary (White)" }
    ]
  };

  return (
    <ScrollWrapper>
      <BackgroundShapes />
      <Navbar />
      <Hero 
        heading={hero.heading} 
        subheading={hero.subheading} 
        ctaButtons={hero.ctaButtons} 
      />
      <CurrentFocus focusAreas={focusAreas} />
      <Work projects={projects} />
      <Footer />
    </ScrollWrapper>
  );
}