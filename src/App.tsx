/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from "./components/Header";
import Hero from "./components/Hero";
import QuickActionBar from "./components/QuickActionBar";
import Specialities from "./components/Specialities";
import TrustNumbers from "./components/TrustNumbers";
import FindDoctor from "./components/FindDoctor";
import WhyChooseUs from "./components/WhyChooseUs";
import HealthPackages from "./components/HealthPackages";
import Testimonials from "./components/Testimonials";
import Locations from "./components/Locations";
import HealthArticles from "./components/HealthArticles";
import Awards from "./components/Awards";
import CtaBanner from "./components/CtaBanner";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen font-sans text-gray-800 bg-white">
      <Header />
      <main>
        <Hero />
        <QuickActionBar />
        <Specialities />
        <TrustNumbers />
        <FindDoctor />
        <WhyChooseUs />
        <HealthPackages />
        <Testimonials />
        <Locations />
        <HealthArticles />
        <Awards />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
