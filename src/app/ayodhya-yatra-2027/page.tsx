import React from "react";
import YatraNavbar from "@/components/yatra/YatraNavbar";
import YatraHero from "@/components/yatra/YatraHero";
import AhobilamMemoriesSection from "@/components/yatra/AhobilamMemoriesSection";
import AhobilamVideosAndStories from "@/components/yatra/AhobilamVideosAndStories";
import AyodhyaIntroSection from "@/components/yatra/AyodhyaIntroSection";
import InterestRegistrationForm from "@/components/yatra/InterestRegistrationForm";
import YatraFooter from "@/components/yatra/YatraFooter";

export default function AyodhyaYatra2027Page() {
  return (
    <main className="min-h-screen flex flex-col bg-[#FCF8F2] text-stone-900 selection:bg-amber-200 selection:text-amber-900">
      <YatraNavbar />
      <YatraHero />
      <AhobilamMemoriesSection />
      <AhobilamVideosAndStories />
      <AyodhyaIntroSection />
      <InterestRegistrationForm />
      <YatraFooter />
    </main>
  );
}
