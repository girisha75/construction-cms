import React, { useEffect } from 'react';
import { useCms } from '../contexts/CmsContext.jsx';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import HomeDemo from '../components/HomeDemo';
import Features from '../components/Features';
import ProductPreview from '../components/ProductPreview';
import HowItWorks from '../components/HowItWorks';
import Benefits from '../components/Benefits';
import DemoVideo from '../components/DemoVideo';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

const RevealOnScroll = ({ children }) => {
    const ref = React.useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            },
            { threshold: 0.1 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) {
                observer.unobserve(ref.current);
            }
        };
    }, []);

    return (
        <div ref={ref} className="reveal">
            {children}
        </div>
    );
};

const LandingPage = () => {
    useEffect(() => {
        const handleScroll = () => {
            const nav = document.querySelector('.navbar');
            if (window.scrollY > 50) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="landing-page-container">
            <Navbar />
            <main>
  <Hero />
                <RevealOnScroll><HomeDemo /></RevealOnScroll>
                <RevealOnScroll><Features /></RevealOnScroll>
                <RevealOnScroll><ProductPreview /></RevealOnScroll>
                <RevealOnScroll><DemoVideo /></RevealOnScroll>
                <RevealOnScroll><HowItWorks /></RevealOnScroll>
                <RevealOnScroll><Benefits /></RevealOnScroll>
                <RevealOnScroll><CTA /></RevealOnScroll>
                <Footer />
            </main>
        </div>
    );
};

export default LandingPage;
