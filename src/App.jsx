import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import { HelmetProvider } from "react-helmet-async";
import Header from "./components/Navigation/Header";
import Footer from "./components/Navigation/Footer";
import ScrollToTop from "./components/Common/ScrollToTop";
import LoadingSpinner from "./components/Common/LoadingSpinner";
import Modal from "./components/Common/Modal";
import ErrorBoundary from "./components/ErrorBoundary";
import { ModalProvider } from "./context/ModalContext";
import { SiteContentProvider } from "./context/SiteContentContext";
import LocalBusinessSchema from "./components/SEO/LocalBusinessSchema";
import useTracking from "./hooks/useTracking";

const Home = lazy(() => import("./pages/Home"));
const Services = lazy(() => import("./pages/Services"));
const Departments = lazy(() => import("./pages/Departments"));
const Doctors = lazy(() => import("./pages/Doctors"));
const DoctorProfile = lazy(() => import("./pages/DoctorProfile"));
const About = lazy(() => import("./pages/About"));
const Accreditations = lazy(() => import("./pages/Accreditations"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const CommunityServices = lazy(() => import("./pages/CommunityServices"));
const CommunityServiceDetail = lazy(() => import("./pages/CommunityServiceDetail"));
const Contact = lazy(() => import("./pages/Contact"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Login = lazy(() => import("./pages/Login"));
const DashboardLayout = lazy(() => import("./pages/dashboard/DashboardLayout"));
const DashboardHome = lazy(() => import("./pages/dashboard/DashboardHome"));
const DashboardAppointments = lazy(() => import("./pages/dashboard/Appointments"));
const DashboardPatients = lazy(() => import("./pages/dashboard/Patients"));
const DashboardDoctors = lazy(() => import("./pages/dashboard/DoctorsList"));
const DashboardStaff = lazy(() => import("./pages/dashboard/Staff"));
const DashboardQueue = lazy(() => import("./pages/dashboard/Queue"));
const DashboardBlog = lazy(() => import("./pages/dashboard/DashboardBlog"));
const DashboardSettings = lazy(() => import("./pages/dashboard/Settings"));
const DashboardWebsite = lazy(() => import("./pages/dashboard/WebsiteContent"));
const DashboardPharmacy = lazy(() => import("./pages/dashboard/Pharmacy"));
const DashboardLab = lazy(() => import("./pages/dashboard/Lab"));
const DashboardRadiology = lazy(() => import("./pages/dashboard/Radiology"));
const DashboardPayroll = lazy(() => import("./pages/dashboard/Payroll"));
const DashboardCommunity = lazy(() => import("./pages/dashboard/CommunityServices"));
const DashboardFinance = lazy(() => import("./pages/dashboard/Finance"));
const DashboardRssSources = lazy(() => import("./pages/dashboard/DashboardRssSources"));
const DashboardTraffic = lazy(() => import("./pages/dashboard/Traffic"));
const NotFound = lazy(() => import("./pages/NotFound"));

function AppLayout() {
  useTracking();
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/departments" element={<Departments />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/doctors/:slug" element={<DoctorProfile />} />
            <Route path="/about" element={<About />} />
            <Route path="/accreditations" element={<Accreditations />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/community-services" element={<CommunityServices />} />
            <Route path="/community-services/:id" element={<CommunityServiceDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <HelmetProvider>
        <ModalProvider>
          <SiteContentProvider>
          <Router>
            <LocalBusinessSchema />
            <Modal />
            <Routes>
              <Route path="/login" element={
                <Suspense fallback={<LoadingSpinner />}>
                  <Login />
                </Suspense>
              } />
              <Route path="/dashboard" element={
                <Suspense fallback={<LoadingSpinner />}>
                  <DashboardLayout />
                </Suspense>
              }>
                <Route index element={<DashboardHome />} />
                <Route path="queue" element={<DashboardQueue />} />
                <Route path="appointments" element={<DashboardAppointments />} />
                <Route path="patients" element={<DashboardPatients />} />
                <Route path="doctors" element={<DashboardDoctors />} />
                <Route path="staff" element={<DashboardStaff />} />
                <Route path="users" element={<DashboardStaff />} />
                <Route path="pharmacy" element={<DashboardPharmacy />} />
                <Route path="lab" element={<DashboardLab />} />
                <Route path="radiology" element={<DashboardRadiology />} />
                <Route path="payroll" element={<DashboardPayroll />} />
                <Route path="community" element={<DashboardCommunity />} />
                <Route path="finance" element={<DashboardFinance />} />
                <Route path="blog" element={<DashboardBlog />} />
                <Route path="rss-sources" element={<DashboardRssSources />} />
                <Route path="website" element={<DashboardWebsite />} />
                <Route path="traffic" element={<DashboardTraffic />} />
                <Route path="settings" element={<DashboardSettings />} />
              </Route>
              <Route path="/*" element={<AppLayout />} />
            </Routes>
          </Router>
          </SiteContentProvider>
        </ModalProvider>
      </HelmetProvider>
    </ErrorBoundary>
  );
}
