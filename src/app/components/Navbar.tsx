import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { ExternalLink } from 'lucide-react';
import mascotSignup from '../../assets/mascot_signup.svg';

const navItems = [
  { id: 'research', label: 'Research' },
  { id: 'synthesise', label: 'Synthesise' },
  { id: 'ideate', label: 'Ideate' },
  { id: 'prototype', label: 'Prototype' },
  { id: 'validate', label: 'Validate' },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState('research');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Update active section based on scroll position
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 150;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-24 xl:px-32">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <img 
              src={mascotSignup} 
              alt="Tripsy Mascot" 
              className="h-8 w-auto"
            />
            <span className="font-semibold" style={{ color: '#2171B5' }}>Tripsy Case Study</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative py-2 transition-colors duration-200 ${
                  activeSection === item.id
                    ? 'text-[#2171B5]'
                    : 'text-gray-600 hover:text-[#2171B5]'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <div
                    className="absolute bottom-0 left-0 right-0 h-0.5"
                    style={{ backgroundColor: '#2171B5' }}
                  />
                )}
              </button>
            ))}
          </div>

          <Button
            style={{ backgroundColor: '#2171B5' }}
            className="hover:opacity-90 transition-opacity"
            onClick={() => window.open('https://www.figma.com/design/pCFtcnKJj6vs0HBXjYl5u5/Tripsy?node-id=61824-7528', '_blank')}
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Open Prototype
          </Button>
        </div>
      </div>
    </nav>
  );
}
