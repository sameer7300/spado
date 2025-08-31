import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import PageBuilderHeader from './components/PageBuilderHeader';
import Footer from './components/Footer';
import PageLoader from './components/PageLoader';
import ScrollToTop from './components/ScrollToTop';
import { usePageLoader } from './hooks/usePageLoader';

// Import all page components
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import EducationPage from './pages/EducationPage';
import PeacebuildingPage from './pages/PeacebuildingPage';
import YouthEngagementPage from './pages/YouthEngagementPage';
import ContactPage from './pages/ContactPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import TestimonialsPage from './pages/TestimonialsPage';
import EmergencyResponsePage from './pages/EmergencyResponsePage';
import ResearchAnalysisPage from './pages/ResearchAnalysisPage';
import StopKillerRobotsPage from './pages/StopKillerRobotsPage';
import SmallArmsResearchPage from './pages/SmallArmsResearchPage';
import ArmedViolenceDisabilityPage from './pages/ArmedViolenceDisabilityPage';
import ArmedViolenceDevelopmentPage from './pages/ArmedViolenceDevelopmentPage';
import InternationalActionPage from './pages/InternationalActionPage';
import ICBLPage from './pages/ICBLPage';
import ClimateChangePage from './pages/ClimateChangePage';
import PakistanYouthClimateInitiativePage from './pages/PakistanYouthClimateInitiativePage';
import YouthAmbassadorsClimateProtectionPage from './pages/YouthAmbassadorsClimateProtectionPage';
import ActiveCitizensCombatClimateChangePage from './pages/ActiveCitizensCombatClimateChangePage';
import TakeChildToSchoolPage from './pages/TakeChildToSchoolPage';
import PrimaryEducationPage from './pages/PrimaryEducationPage';
import ImprovedGovernancePage from './pages/ImprovedGovernancePage';
import GoodGovernancePage from './pages/GoodGovernancePage';
import ArmsControlPage from './pages/ArmsControlPage';
import AutonomousWeaponSystemsPage from './pages/AutonomousWeaponSystemsPage';
import LandminesClusterMunitionsPage from './pages/LandminesClusterMunitionsPage';
import SmallArmsLightWeaponsPage from './pages/SmallArmsLightWeaponsPage';
import ExplosiveWeaponsPage from './pages/ExplosiveWeaponsPage';
import NotFoundPage from './pages/NotFoundPage';

// Import PageBuilder components
import { PageBuilderEditor, PageBuilderList, PublishedPageView } from './pagebuilder';

// Import Auth components
import LoginPage from './components/auth/LoginPage';
import AdminDashboard from './components/auth/AdminDashboard';
import ProtectedRoute from './components/auth/ProtectedRoute';

import './App.css';

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

function AppContent() {
  const isLoading = usePageLoader();
  const location = useLocation();
  
  // Check if current route is a PageBuilder admin route (not including published pages)
  const isPageBuilderRoute = location.pathname.startsWith('/pagebuilder');

  return (
    <>
      <PageLoader isLoading={isLoading} />
      <ScrollToTop />
      {isPageBuilderRoute ? <PageBuilderHeader /> : <Header />}
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/education" element={<EducationPage />} />
          <Route path="/peacebuilding" element={<PeacebuildingPage />} />
          <Route path="/youth-engagement" element={<YouthEngagementPage />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/emergency-response" element={<EmergencyResponsePage />} />
          <Route path="/research-analysis" element={<ResearchAnalysisPage />} />
          <Route path="/stop-killer-robots" element={<StopKillerRobotsPage />} />
          <Route path="/small-arms-research" element={<SmallArmsResearchPage />} />
          <Route path="/international-action" element={<InternationalActionPage />} />
          <Route path="/icbl" element={<ICBLPage />} />
          <Route path="/armed-violence-disability" element={<ArmedViolenceDisabilityPage />} />
          <Route path="/armed-violence-development" element={<ArmedViolenceDevelopmentPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/climate-change" element={<ClimateChangePage />} />
          <Route path="/pakistan-youth-climate-initiative" element={<PakistanYouthClimateInitiativePage />} />
          <Route path="/youth-ambassadors-climate-protection" element={<YouthAmbassadorsClimateProtectionPage />} />
          <Route path="/active-citizens-combat-climate-change" element={<ActiveCitizensCombatClimateChangePage />} />
          <Route path="/take-child-to-school" element={<TakeChildToSchoolPage />} />
          <Route path="/primary-education" element={<PrimaryEducationPage />} />
          <Route path="/improved-governance" element={<ImprovedGovernancePage />} />
          <Route path="/good-governance" element={<GoodGovernancePage />} />
          <Route path="/arms-controle" element={<ArmsControlPage />} />
          <Route path="/aws" element={<AutonomousWeaponSystemsPage />} />
          <Route path="/lcm" element={<LandminesClusterMunitionsPage />} />
          <Route path="/salw" element={<SmallArmsLightWeaponsPage />} />
          <Route path="/ewipa" element={<ExplosiveWeaponsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          
          {/* Admin routes */}
          <Route path="/admin/login" element={<LoginPage />} />
          <Route path="/admin/dashboard" element={
            <ProtectedRoute requireSuperuser={true}>
              <AdminDashboard />
            </ProtectedRoute>
          } />
          
          {/* PageBuilder routes */}
          <Route path="/pagebuilder" element={
            <ProtectedRoute requireSuperuser={true}>
              <PageBuilderList />
            </ProtectedRoute>
          } />
          <Route path="/pagebuilder/editor/:id" element={
            <ProtectedRoute requireSuperuser={true}>
              <PageBuilderEditor />
            </ProtectedRoute>
          } />
          <Route path="/page/:slug" element={<PublishedPageView />} />
     
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
