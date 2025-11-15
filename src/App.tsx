import Header from './components/Header';
import Hero from './components/Hero';
import IconFeatures from './components/IconFeatures';
import DiscoverClasses from './components/DiscoverClasses';
import Categories from './components/Categories';
import Features from './components/Features';
import Teachers from './components/Teachers';
import BecomeTeacher from './components/BecomeTeacher';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <IconFeatures />
      <DiscoverClasses />
      <Categories />
      <Features />
      <Teachers />
      <BecomeTeacher />
      <Testimonials />
      <Blog />
      <Newsletter />
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
