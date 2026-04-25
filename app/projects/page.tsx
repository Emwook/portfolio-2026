import BackgroundShapes from "../components/BackgroundShape";
import Footer from "../components/Footer";
import Navbar from "../components/NavBar";
import ProjectsPage from "../components/ProjectsPage";
import { client } from "@/sanity/lib/client";

export default async function Page() {
  const projects = await client.fetch(`*[_type == "project"] | order(orderRank asc){
    _id,
    title,
    description,
    tags,
    accentColor,
    github,
    link,
  }`) || [];

  return (
    <>
        <BackgroundShapes />
        <Navbar />
        <ProjectsPage projects={projects} />;
        <Footer />
    </>
  )
}