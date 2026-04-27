import AboutPage from "../components/AboutPage"
import { client } from "@/sanity/lib/client";
import BackgroundShapes from "../components/BackgroundShape";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

export default async function Page() {
  const data = await client.fetch(`*[_type == "about"][0]{
    title,
    philosophy,
    bio,
    principles,
    currentInterests,
    ctaText,
    email,
    github,
    linkedin
  }`);

  return( 
     <>
        <BackgroundShapes />
        <Navbar />
        <AboutPage data={data} />
        <Footer/>
     </>
);
}