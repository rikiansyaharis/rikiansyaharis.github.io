import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Education from "./sections/Education";
import Preloader from "./components/Preloader";

import {
  translations,
  getInitialLanguage,
  saveLanguage,
} from "./data/lang/language";

import { useEffect, useState } from "react";

import FloatingWhatsApp from "./components/FloatingWhatsApp";
import ScrollProgress from "./components/ScrollProgress";
import { UserProvider } from "./context/UserContext";
import Skills from "./sections/Skills";

function App() {
  const [language, setLanguage] = useState(getInitialLanguage);

  useEffect(() => {
    saveLanguage(language);
  }, [language]);

  const translation = translations[language] || translations.en;
  const profile = translation.profile;

  return (
      <UserProvider>
        <Preloader />
        <div className="bg-[#FAFAFC] dark:bg-[#0B0F19] text-slate-800 dark:text-slate-200 antialiased selection:bg-indigo-500 selection:text-white transition-colors duration-300 min-h-screen flex flex-col justify-between">

          <ScrollProgress />

          <Navbar
            language={language}
            setLanguage={setLanguage}
            translation={translation}
            profile={profile}
          />

          <main className="flex-grow">
            <Hero translation={translation} profile={profile} />
            <About translation={translation} profile={profile} language={language} />
            <Experience translation={translation} language={language} />
            <Education translation={translation} language={language} />
            <Skills translation={translation} language={language} />
          </main>


        </div>
        <FloatingWhatsApp
          profile={profile}
          translation={translation}
        />
      </UserProvider>
  );
}

export default App;