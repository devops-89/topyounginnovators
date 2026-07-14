"use client";

import Footer from "@/components/widgets/Footer";
import { Box } from "@mui/material";
import AwardsBenefitsSection from "./sections/AwardsBenefits";
import AboutCompetitionsSection from "./sections/Competition";
import ContactSection from "./sections/Contact";
import Hero from "./sections/Hero";
import GlobalHeadlinesSection from "./sections/GlobalHeadlines";
import IdeaWhatSection from "./sections/IdeaWhat";
import ParticipationJourneySection from "./sections/ParticipationJourney";
import WhyParticipateSection from "./sections/WhyParticipate";

const HomeLayout = () => {
  return (
    <Box>
      <Hero />
      <GlobalHeadlinesSection />
      <Box id="idea">
        <IdeaWhatSection />
      </Box>
      <Box id="journey">
        <ParticipationJourneySection />
      </Box>
      <Box id="awards">
        <AwardsBenefitsSection />
      </Box>
      <Box id="why-participate">
        <WhyParticipateSection />
      </Box>
      <Box id="competitions">
        <AboutCompetitionsSection />
      </Box>
      <Box id="contact">
        <ContactSection />
      </Box>
      <Footer />
    </Box>
  );
};

export default HomeLayout;
