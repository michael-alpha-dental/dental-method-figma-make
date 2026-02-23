import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { Introduction } from "./components/Introduction";
import { Services } from "./components/Services";
import { EdgyPhotoSection1 } from "./components/EdgyPhotoSection1";
import { MeetTheDoctor } from "./components/MeetTheDoctor";
import { FullWidthImageSection } from "./components/FullWidthImageSection";
import { VideoSection } from "./components/VideoSection";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { EmergencyStrip } from "./components/EmergencyStrip";
import { EdgyPhotoSection2 } from "./components/EdgyPhotoSection2";
import { PhotoGallery } from "./components/PhotoGallery";
import { Reviews } from "./components/Reviews";
import { Insurance } from "./components/Insurance";
import { MembershipPlans } from "./components/MembershipPlans";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { BookAppointment } from "./components/BookAppointment";
import { AboutPage } from "./components/AboutPage";
import { DynamicServicePage } from "./components/DynamicServicePage";
import { EmergencyDentalLanding } from "./components/EmergencyDentalLanding";
import { CosmeticDentistryLanding } from "./components/CosmeticDentistryLanding";
import { GeneralDentistryLanding } from "./components/GeneralDentistryLanding";
import { RestorativeDentistryLanding } from "./components/RestorativeDentistryLanding";
import { AnimatedDivider } from "./components/AnimatedDivider";
import { servicesData } from "./data/services";
import { useState } from "react";

type Page =
  | "home"
  | "about"
  | "book-appointment"
  | "service"
  | "emergency-dental"
  | "cosmetic-dentistry"
  | "general-dentistry"
  | "restorative-dentistry";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [currentServiceId, setCurrentServiceId] =
    useState<string>("teeth-whitening");

  const handleNavigate = (page: Page, serviceId?: string) => {
    setCurrentPage(page);
    if (serviceId) {
      setCurrentServiceId(serviceId);
    }
    // Scroll to top when navigating
    window.scrollTo(0, 0);
  };

  const currentService = servicesData[currentServiceId];

  return (
    <div className="bg-zinc-950 min-h-screen">
      <Navigation
        onNavigate={handleNavigate}
        currentPage={currentPage}
      />

      {currentPage === "home" ? (
        <>
          <Hero />
          <Introduction />
          <AnimatedDivider theme="light" />
          <Services
            onNavigateToService={(serviceId) => {
              // Route to appropriate category landing page
              if (serviceId === "cosmetic-dentistry") {
                handleNavigate("cosmetic-dentistry");
              } else if (serviceId === "general-dentistry") {
                handleNavigate("general-dentistry");
              } else if (
                serviceId === "restorative-dentistry"
              ) {
                handleNavigate("restorative-dentistry");
              } else if (serviceId === "emergency-dental") {
                handleNavigate("emergency-dental");
              } else {
                handleNavigate("service", serviceId);
              }
            }}
          />
          <EdgyPhotoSection1 />
          <MeetTheDoctor />
          <FullWidthImageSection />
          <VideoSection />
          <WhyChooseUs />
          <EmergencyStrip />
          <EdgyPhotoSection2 />
          <PhotoGallery />
          <Reviews />
          <Insurance />
          <MembershipPlans />
          <Contact />
          <Footer />
        </>
      ) : currentPage === "book-appointment" ? (
        <>
          <BookAppointment />
          <Footer />
        </>
      ) : currentPage === "about" ? (
        <>
          <AboutPage />
          <Footer />
        </>
      ) : currentPage === "emergency-dental" ? (
        <>
          <EmergencyDentalLanding />
          <Footer />
        </>
      ) : currentPage === "cosmetic-dentistry" ? (
        <>
          <CosmeticDentistryLanding />
          <Footer />
        </>
      ) : currentPage === "general-dentistry" ? (
        <>
          <GeneralDentistryLanding />
          <Footer />
        </>
      ) : currentPage === "restorative-dentistry" ? (
        <>
          <RestorativeDentistryLanding />
          <Footer />
        </>
      ) : (
        <>
          <DynamicServicePage
            service={currentService}
            onNavigate={handleNavigate}
          />
          <Footer />
        </>
      )}
    </div>
  );
}