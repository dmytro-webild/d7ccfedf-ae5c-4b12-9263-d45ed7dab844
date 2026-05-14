"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import { useState } from "react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import { ShieldCheck, Smartphone, Zap, Settings } from "lucide-react";

export default function LandingPage() {
  const [showAdmin, setShowAdmin] = useState(false);

  const handleAdminAuth = () => {
    const password = prompt("Enter admin password:");
    if (password === "moon5235f") {
      setShowAdmin(true);
      alert("Admin Mode Enabled: You can now customize pricing and features.");
    } else {
      alert("Incorrect password.");
    }
  };

  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="medium"
        sizing="mediumSizeLargeTitles"
        background="grid"
        cardStyle="glass-elevated"
        primaryButtonStyle="flat"
        secondaryButtonStyle="layered"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        { name: "Home", id: "hero" },
        { name: "Features", id: "features" },
        { name: "Pricing", id: "pricing" },
        { name: "Contact", id: "contact" },
      ]}
      brandName="Agency X"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDualMedia
      background={{ variant: "gradient-bars" }}
      title="Build Your Digital Future Today"
      description="Premium web design and development solutions built to scale. Connect with our experts via WhatsApp for a custom strategy."
      tag="Trusted Agency"
      buttons={[{ text: "Contact on WhatsApp", href: "https://wa.me/916396296465" }]}
      mediaItems={[
        { imageSrc: "http://img.b2bpic.net/free-photo/industrial-designers-working-office_23-2149307796.jpg", imageAlt: "web agency hero background" },
        { imageSrc: "http://img.b2bpic.net/free-photo/mockup-tablet-servers-monitoring_482257-89019.jpg", imageAlt: "software dashboard mockup" }
      ]}
      mediaAnimation="slide-up"
      rating={5}
      ratingText="Rated 5/5 by 500+ global clients"
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="Crafting Exceptional Digital Experiences"
      description="We blend innovative design with robust engineering to help brands stand out in the digital landscape."
      bulletPoints={[
        { title: "Custom Strategy", description: "Tailored solutions for your business." },
        { title: "Rapid Development", description: "Fast turnarounds without quality loss." },
        { title: "24/7 Support", description: "Dedicated assistance for your growth." },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/happy-young-colleagues-office-coworking_171337-17719.jpg"
      imageAlt="professional team collaboration"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        { title: "Ultra-Fast Load", description: "Optimized performance for better ranking.", icon: Zap, mediaItems: [{ imageSrc: "http://img.b2bpic.net/free-photo/laptop-with-blank-screen-on-wooden-table_144627-46387.jpg" }, { imageSrc: "http://img.b2bpic.net/free-photo/server-room-with-racks_1262-11340.jpg" }] },
        { title: "Responsive First", description: "Seamless experience on all devices.", icon: Smartphone, mediaItems: [{ imageSrc: "http://img.b2bpic.net/free-photo/man-using-smartphone-in-cafe_144627-24898.jpg" }, { imageSrc: "http://img.b2bpic.net/free-photo/tablet-with-responsive-web-design_1150-13612.jpg" }] },
        { title: "Secure Infrastructure", description: "Rock-solid protection for your data.", icon: ShieldCheck, mediaItems: [{ imageSrc: "http://img.b2bpic.net/free-photo/cyber-security-concept-with-lock-icon_1150-6712.jpg" }, { imageSrc: "http://img.b2bpic.net/free-photo/data-protection-concept_1262-4302.jpg" }] },
      ]}
      title="Why Choose Our Services"
      description="Industry leading standards integrated into every project."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="scale-rotate"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        { id: "p1", name: "Corporate Website", price: "₹25,000", imageSrc: "http://img.b2bpic.net/free-photo/file-folder-document-paper-ui-icon-sign-symbol-3d-rendering_56104-1927.jpg", imageAlt: "saas product interface" },
        { id: "p2", name: "E-commerce Store", price: "₹45,000", imageSrc: "http://img.b2bpic.net/free-photo/cell-phone-shopping-cart-online-shopping-mobile-shopping-concept_1387-989.jpg", imageAlt: "ecommerce mobile store" },
        { id: "p3", name: "Portfolio Site", price: "₹15,000", imageSrc: "http://img.b2bpic.net/free-photo/web-design-website-coding-concept_53876-64988.jpg", imageAlt: "landing page website design" },
      ]}
      title="Our Web Services"
      description="Comprehensive solutions tailored to your specific needs."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        { id: "basic", badge: "Entry", price: "₹19,999", subtitle: "Perfect for starters", buttons: [{ text: "Get Started", href: "https://wa.me/916396296465" }], features: ["Landing Page", "Mobile Optimized", "Fast Support"] },
        { id: "pro", badge: "Pro", price: "₹49,999", subtitle: "For growing businesses", buttons: [{ text: "Choose Pro", href: "https://wa.me/916396296465" }], features: ["Corporate Site", "SEO Included", "Dedicated Support"] },
        { id: "enterprise", badge: "Enterprise", price: "₹99,999", subtitle: "For large teams", buttons: [{ text: "Contact Sales", href: "https://wa.me/916396296465" }], features: ["E-commerce", "Admin Dashboard", "API Integration"] },
      ]}
      title="Select Your Web Plan"
      description="Transparent pricing with no hidden costs."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        { id: "1", name: "John Doe", imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-young-businessman-looking-camera_23-2147839978.jpg", imageAlt: "business professional portrait" },
        { id: "2", name: "Jane Smith", imageSrc: "http://img.b2bpic.net/free-photo/front-view-cute-girl-looking-away_23-2148436134.jpg", imageAlt: "business professional portrait" },
        { id: "3", name: "Mike Ross", imageSrc: "http://img.b2bpic.net/free-photo/young-female-with-pinkish-hair-posing_344912-846.jpg", imageAlt: "business professional portrait" },
        { id: "4", name: "Rachel Zane", imageSrc: "http://img.b2bpic.net/free-photo/happy-mature-businessman-showing-thumb-up_1262-3024.jpg", imageAlt: "business professional portrait" },
        { id: "5", name: "Harvey Specter", imageSrc: "http://img.b2bpic.net/free-photo/portrait-optimistic-businessman-formalwear_1262-3600.jpg", imageAlt: "business professional portrait" },
      ]}
      cardTitle="What Our Clients Say"
      cardTag="Testimonials"
      cardAnimation="blur-reveal"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        { id: "1", title: "How to request changes?", content: "You can request changes via WhatsApp at 6396296465." },
        { id: "2", title: "How do I access admin?", content: "Admin access is available at the end of the site with password moon5235f." },
        { id: "3", title: "Are plans customizable?", content: "Yes, pricing and features can be customized per your requirement." },
      ]}
      title="Frequently Asked Questions"
      faqsAnimation="slide-up"
      description="Have questions about our process? We've got answers."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Let's Get Started"
      description="Inquire about our custom web design services today."
      inputs={[
        { name: "name", type: "text", placeholder: "Your Name", required: true },
        { name: "email", type: "email", placeholder: "Your Email", required: true },
      ]}
      textarea={{ name: "message", placeholder: "How can we help you?", rows: 4, required: true }}
      imageSrc="http://img.b2bpic.net/free-photo/happy-business-people-shaking-hands-business-success_1150-2611.jpg"
      buttonText="Submit Inquiry"
      imageAlt="customer service contact"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Agency X"
      copyrightText="© 2025 Agency X | Admin Access: moon5235f"
    />
  </div>

  <button
    onClick={handleAdminAuth}
    className="fixed bottom-6 right-6 p-4 bg-primary text-primary-cta-text rounded-full shadow-2xl hover:scale-110 transition-transform z-[9999]"
    aria-label="Admin Panel"
  >
    <Settings className="w-6 h-6" />
  </button>
      </ReactLenis>
    </ThemeProvider>
  );
}
