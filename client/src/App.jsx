import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import Loader from './components/common/Loader';
import PageLoader from './components/common/PageLoader';
import Layout from './components/layout/Layout';

// Lazy load pages for better performance
const Home = lazy(() => import('./pages/Home'));
const Rooms = lazy(() => import('./pages/Rooms'));
const RoomDetail = lazy(() => import('./pages/RoomDetail'));
const Dining = lazy(() => import('./pages/Dining'));
const Spa = lazy(() => import('./pages/Spa'));
const Gallery = lazy(() => import('./pages/Gallery'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Booking = lazy(() => import('./pages/Booking'));
const Confirmation = lazy(() => import('./pages/Confirmation'));
const NotFound = lazy(() => import('./pages/NotFound'));

/**
 * App Component - Main application entry point
 * Sets up routing with lazy loading for each page
 * Includes splash screen loader on initial load
 */
function App() {
  const [showLoader, setShowLoader] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if loader has been shown before
    const loaderShown = sessionStorage.getItem('aurumLoaderShown');
    if (loaderShown) {
      setShowLoader(false);
      setIsLoading(false);
    } else {
      sessionStorage.setItem('aurumLoaderShown', 'true');
    }
  }, []);

  const handleLoaderComplete = () => {
    setShowLoader(false);
    setTimeout(() => setIsLoading(false), 300);
  };

  if (isLoading && showLoader) {
    return <PageLoader onComplete={handleLoaderComplete} />;
  }

  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="rooms" element={<Rooms />} />
          <Route path="rooms/:slug" element={<RoomDetail />} />
          <Route path="dining" element={<Dining />} />
          <Route path="spa" element={<Spa />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="booking" element={<Booking />} />
          <Route path="booking/confirmation" element={<Confirmation />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
