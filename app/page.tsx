import { getCreaciones, getPatrones, getConfig } from "@/lib/data";
import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import Patrones from "@/components/Patrones";
import Sobre from "@/components/Sobre";
import Footer from "@/components/Footer";

export default async function Home() {
  const [creaciones, patrones, config] = await Promise.all([
    getCreaciones(),
    getPatrones(),
    getConfig(),
  ]);

  return (
    <>
      <Hero />
      <Gallery creaciones={creaciones} />
      <Patrones patrones={patrones} />
      <Sobre config={config} />
      <Footer config={config} />
    </>
  );
}
