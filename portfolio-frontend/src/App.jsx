import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { MotionConfig, AnimatePresence, motion } from "framer-motion";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import CommandPalette from "./components/CommandPalette";
import { LanguageProvider } from "./i18n/LanguageContext";

// Chargée à la demande : la page CV n'alourdit pas le bundle de l'accueil
const CVPage = lazy(() => import("./pages/CVPage"));

// Transition douce entre l'accueil et la page CV : fondu et léger glissement,
// transform et opacity uniquement, courte et interruptible.
function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12, transition: { duration: 0.18, ease: [0.22, 1, 0.36, 1] } }}
        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      >
        <Suspense fallback={<div className="min-h-screen bg-darkBg" />}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/cv" element={<CVPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    // reducedMotion="user" : respecte le réglage « réduire les animations » du système
    <LanguageProvider>
    <MotionConfig reducedMotion="user">
      <Router>
        <CommandPalette />
        <AnimatedRoutes />
      </Router>
    </MotionConfig>
    </LanguageProvider>
  );
}

export default App;
