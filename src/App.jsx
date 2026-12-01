import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import ProductSection from './components/ProductSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import RevealSection from './components/RevealSection';
import { smoothScrollTo } from './utils/smoothScroll';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Home Textiles');
  const [selectedItem, setSelectedItem] = useState(null);

  const handleSelectProductCategory = (categoryTitle, itemName = null) => {
    setSelectedCategory(categoryTitle);
    setSelectedItem(itemName);
    smoothScrollTo('contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1A1C1A]">
      <Header
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />
      <main className="flex-1">
        <Hero />
        <RevealSection>
          <About />
        </RevealSection>
        <RevealSection>
          <ProductSection onSelectCategory={handleSelectProductCategory} />
        </RevealSection>
        <RevealSection>
          <Contact selectedCategory={selectedCategory} selectedItem={selectedItem} />
        </RevealSection>
      </main>
      <Footer />
    </div>
  );
}
