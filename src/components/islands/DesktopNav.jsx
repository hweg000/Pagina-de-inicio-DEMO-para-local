import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import * as Icons from 'lucide-react';

export default function DesktopNav({ links, currentPath = '/' }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [activeHref, setActiveHref] = useState(currentPath);

  const normalize = (value = '') => value.replace(/\/$/, '');

  const isActive = (href) => {
    if (!href) return false;
    const normalizedHref = normalize(href);
    const normalizedActive = normalize(activeHref || currentPath);

    if (normalizedActive.includes('#')) {
      return normalizedActive === normalizedHref;
    }

    if (normalizedHref === '/' || /^\/[a-z]{2}$/.test(normalizedHref)) {
      return normalizedActive === normalizedHref;
    }

    return normalizedActive === normalizedHref || normalizedActive.startsWith(normalizedHref);
  };

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const updateFromLocation = () => {
      const next = `${window.location.pathname}${window.location.hash}`;
      setActiveHref(next || currentPath);
    };

    updateFromLocation();
    window.addEventListener('hashchange', updateFromLocation);

    const sectionLinks = links
      .filter((link) => link.href && link.href.includes('#'))
      .map((link) => {
        const hash = link.href.split('#')[1];
        return { href: link.href, id: hash };
      });

    const sections = sectionLinks
      .map((item) => ({ ...item, el: document.getElementById(item.id) }))
      .filter((item) => item.el);

    if (!sections.length) {
      return () => window.removeEventListener('hashchange', updateFromLocation);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (!visible.length) return;

        const top = visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const match = sections.find((item) => item.el === top.target);
        if (match) {
          setActiveHref(match.href);
        }
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: [0.2, 0.45, 0.6],
      },
    );

    sections.forEach((item) => observer.observe(item.el));

    return () => {
      window.removeEventListener('hashchange', updateFromLocation);
      observer.disconnect();
    };
  }, [links, currentPath]);

  const handleKeyDown = (e, index) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setHoveredIndex(hoveredIndex === index ? null : index);
    } else if (e.key === 'Escape') {
      setHoveredIndex(null);
    }
  };

  return (
    <nav className="hidden md:flex items-center gap-6" onMouseLeave={() => setHoveredIndex(null)} aria-label="Main Navigation">
      <ul className="flex items-center gap-6 m-0 p-0 list-none">
        {links.map((link, index) => {
          const isLinkActive = isActive(link.href || '') || (link.children && link.children.some(child => isActive(child.href)));
          
          return (
          <li 
            key={link.label}
            className="relative"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {link.children ? (
              <button
                className={`relative flex items-center gap-1 text-sm font-medium transition-colors bg-transparent border-0 cursor-pointer p-0 ${
                  hoveredIndex === index || isLinkActive ? 'text-current opacity-100 font-semibold' : 'text-current opacity-70 hover:opacity-100'
                }`}
                aria-expanded={hoveredIndex === index}
                aria-haspopup="true"
                aria-controls={`dropdown-${index}`}
                onClick={() => setHoveredIndex(hoveredIndex === index ? null : index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
              >
                {link.label}
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${
                  hoveredIndex === index ? 'rotate-180' : ''
                }`} aria-hidden="true" />
                <span
                  className={`pointer-events-none absolute -bottom-1.5 left-0 right-0 h-[2px] rounded-full bg-primary transition-opacity ${
                    isLinkActive ? 'opacity-100' : 'opacity-0'
                  }`}
                  aria-hidden="true"
                />
              </button>
            ) : (
                <a 
                    href={link.href}
                    onClick={() => setActiveHref(link.href)}
                    className={`relative text-sm font-medium transition-colors ${
                        isLinkActive ? 'text-current opacity-100 font-semibold' : 'text-current opacity-70 hover:opacity-100'
                    }`}
                >
                    {link.label}
                    <span
                      className={`pointer-events-none absolute -bottom-1.5 left-0 right-0 h-[2px] rounded-full bg-primary transition-opacity ${
                        isLinkActive ? 'opacity-100' : 'opacity-0'
                      }`}
                      aria-hidden="true"
                    />
                </a>
            )}

            <AnimatePresence>
              {hoveredIndex === index && link.children && (
                <motion.div
                  id={`dropdown-${index}`}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute top-full left-0 pt-4 w-60 z-50"
                  role="menu"
                >
                   <div className="p-2 bg-background/95 backdrop-blur-xl border border-foreground/10 rounded-xl shadow-xl shadow-black/5 overflow-hidden">
                       <ul className="flex flex-col gap-1 m-0 p-0 list-none">
                         {link.children.map((child) => {
                           const Icon = child.icon ? Icons[child.icon] : null;
                           return (
                           <li key={child.href} role="none">
                             <a
                               href={child.href}
                               className="block px-4 py-3 text-sm rounded-lg hover:bg-foreground/5 transition-colors group"
                               role="menuitem"
                             >
                               <div className="flex items-center gap-3">
                                 {Icon && (
                               <Icon className="w-5 h-5 text-primary/70 group-hover:text-primary transition-colors" aria-hidden="true" />
                                 )}
                                 <div>
                                   <div className="font-medium text-foreground group-hover:text-primary transition-colors">
                                     {child.label}
                                   </div>
                                   {child.description && (
                                     <div className="text-xs text-foreground/50 mt-1 line-clamp-1">
                                       {child.description}
                                     </div>
                                   )}
                                 </div>
                               </div>
                             </a>
                           </li>
                         )})}
                       </ul>
                   </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
            );
        })}
      </ul>
    </nav>
  );
}
