import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MotionConfig } from "framer-motion";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { lazy, Suspense, useEffect, type ReactNode } from "react";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackgroundMusic from "@/components/BackgroundMusic";
import SiteEntryGate from "@/components/SiteEntryGate";
import CampaignPopup from "@/components/CampaignPopup";
import ErrorBoundary from "@/components/ErrorBoundary";
import { isJourneyPath } from "@/lib/siteGate";
import Index from "./pages/Index.tsx";

// Every page except the home page loads on demand, so the first visit downloads less.
const Meny = lazy(() => import("./pages/Meny.tsx"));
const Upplevelser = lazy(() => import("./pages/Upplevelser.tsx"));
const Information = lazy(() => import("./pages/Information.tsx"));
const BokaOss = lazy(() => import("./pages/BokaOss.tsx"));
const VarResa = lazy(() => import("./pages/VarResa.tsx"));
const KommerSnart = lazy(() => import("./pages/KommerSnart.tsx"));
const FAQ = lazy(() => import("./pages/FAQ.tsx"));
const Cateringpaket = lazy(() => import("./pages/Cateringpaket.tsx"));
const Grill = lazy(() => import("./pages/Grill.tsx"));
const Foodtruck = lazy(() => import("./pages/Foodtruck.tsx"));
const PopUp = lazy(() => import("./pages/PopUp.tsx"));
const OmFlavorboss = lazy(() => import("./pages/OmFlavorboss.tsx"));
const Integritetspolicy = lazy(() => import("./pages/Integritetspolicy.tsx"));
const Cookiepolicy = lazy(() => import("./pages/Cookiepolicy.tsx"));
const NotFound = lazy(() => import("./pages/NotFound.tsx"));

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
};

// Footer is hidden on the immersive "Vårt Äventyr" journey route
const ConditionalFooter = () => {
  const { pathname } = useLocation();
  if (isJourneyPath(pathname)) return null;
  return <Footer />;
};

const ConditionalNavbar = () => {
  const { pathname } = useLocation();
  if (isJourneyPath(pathname)) return null;
  return <Navbar />;
};

// Resets the error boundary when the route changes, so a crash on one page
// does not persist after clicking a nav link.
const RoutedErrorBoundary = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation();
  return <ErrorBoundary resetKey={pathname}>{children}</ErrorBoundary>;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <LanguageProvider>
        <MotionConfig reducedMotion="user">
        <Toaster />
        <Sonner />
        <BrowserRouter>
          {/* Outer boundary: a crash in the navbar, gate, music, popup or footer must not blank the app. */}
          <ErrorBoundary>
          <ScrollToTop />
          <SiteEntryGate />
          <BackgroundMusic />
          <CampaignPopup />
          <ConditionalNavbar />
          <RoutedErrorBoundary>
          <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/meny" element={<Meny />} />
            <Route path="/upplevelser" element={<Upplevelser />} />
            <Route path="/information" element={<Information />} />
            <Route path="/boka-oss" element={<BokaOss />} />
            <Route path="/var-resa" element={<VarResa />} />
            <Route path="/vart-aventyr" element={<Navigate to="/var-resa" replace />} />
            <Route path="/aventyr-snart" element={<Navigate to="/kommer-snart" replace />} />
            <Route path="/kommer-snart" element={<KommerSnart />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/cateringpaket" element={<Cateringpaket />} />
            <Route path="/grill" element={<Grill />} />
            <Route path="/foodtruck" element={<Foodtruck />} />
            <Route path="/pop-up" element={<PopUp />} />
            <Route path="/omFlavorboss" element={<OmFlavorboss />} />
            <Route path="/integritetspolicy" element={<Integritetspolicy />} />
            <Route path="/cookiepolicy" element={<Cookiepolicy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
          </RoutedErrorBoundary>
          <ConditionalFooter />
          </ErrorBoundary>
        </BrowserRouter>
        </MotionConfig>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
