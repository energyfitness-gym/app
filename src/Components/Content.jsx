import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import About from "./About";
import Facilities from "./Facilities";
import Footer from "./Footer1";
import Gallery from "./Gallery";
import Home from "./Home";
import InstagramFeed from "./InstagramFeed";
import OwnerStory from "./OwnerStory";

function Content() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    const timer = window.setTimeout(() => {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    }, 0);

    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <>
      <Home />
      <About />
      <OwnerStory />
      <Facilities />
      <Gallery />
      <InstagramFeed />
      <Footer />
    </>
  );
}

export default Content;
