import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { WorkDone } from "@/components/site/WorkDone";
import { Gallery } from "@/components/site/Gallery";
import { Products } from "@/components/site/Products";
import { Vendors } from "@/components/site/Vendors";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { EnquiryProvider } from "@/components/site/EnquiryDialog";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    document.title =
      "S Fire Line — Fire Safety Engineers Pune | Extinguishers, Hydrant, AMC, Refilling";

    const setMeta = (name: string, content: string, attr: "name" | "property" = "name") => {
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    const description =
      "S Fire Line, Pune — ISI & CE certified fire safety engineers. Fire extinguishers, hydrant systems, FM 200, alarm panels, AMC, refilling, hydro testing, installation & training. Trusted by Godrej, L&T, Indiabulls. Call +91 81810 26666.";

    setMeta("description", description);
    setMeta(
      "keywords",
      "fire safety Pune, fire extinguisher dealer Pune, fire hydrant system Pune, fire AMC Pune, fire extinguisher refilling Pune, FM 200 system, fire alarm panel installation, fire safety contractor Shikrapur Chakan, fire safety training Pune, S Fire Line"
    );
    setMeta("robots", "index, follow, max-snippet:-1, max-image-preview:large");
    setMeta("author", "S Fire Line");

    setMeta("og:title", "S Fire Line — Fire Safety Engineers, Pune", "property");
    setMeta("og:description", description, "property");
    setMeta("og:type", "website", "property");
    setMeta("og:locale", "en_IN", "property");
    setMeta("og:url", window.location.href, "property");

    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", "S Fire Line — Fire Safety Engineers, Pune");
    setMeta("twitter:description", description);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", window.location.origin + "/");

    // JSON-LD structured data — LocalBusiness for Google rich results
    const ldId = "ld-localbusiness";
    document.getElementById(ldId)?.remove();
    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.id = ldId;
    ld.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: "S Fire Line",
      image: window.location.origin + "/og-image.jpg",
      "@id": window.location.origin,
      url: window.location.origin,
      telephone: "+91-81810-26666",
      email: "Sfireline7@gmail.com",
      priceRange: "₹₹",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Shikrapur Chakan Road, Jategaon Fata, Jategaon Khurd, Tal. Shirur",
        addressLocality: "Pune",
        addressRegion: "Maharashtra",
        postalCode: "412208",
        addressCountry: "IN",
      },
      areaServed: ["Pune", "Maharashtra", "India"],
      founder: "Ajim Patel",
      description,
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "20:00",
      },
      sameAs: [],
    });
    document.head.appendChild(ld);
  }, []);

  return (
    <EnquiryProvider>
      <main className="min-h-screen bg-background">
        <Navbar />
        <Hero />
        <About />
        <Services />
        <WorkDone />
        <Gallery />
        <Products />
        <Vendors />
        <Contact />
        <Footer />
      </main>
    </EnquiryProvider>
  );
};

export default Index;
