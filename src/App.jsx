import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Footer from './components/Footer';
import FeaturesSection from './components/FeaturesSec';
import DemoSection from './components/DemoSection';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <FeaturesSection/>
      <DemoSection/>
      <Footer />
    </div>
  );
}

export default App;