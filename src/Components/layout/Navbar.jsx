// src/Components/layout/Navbar.jsx — themed to match the mockup:

// "DS" monogram, amber accent, gold underline on the active link,

// outlined "Download CV" pill on the right. (The social icons live in

// the Hero's bottom-left row, like the mockup.)

import { useState } from 'react';

import { Menu, X, Download } from 'lucide-react';

import { personal, navLinks } from '../../data/personal';

import Monogram from '../ui/Monogram'

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  const [active, setActive] = useState('#hero'); // matches navLinks[0].url

  

  const handleNavClick = (url) => {

    setActive(url);

    setMenuOpen(false);

  };

  

  return (

    <header className="fixed inset-x-0 top-0 z-50 bg-[#060402]/70 backdrop-blur-md">

      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">

        {/* monogram — text comes from personal.initials */}

        {/* <a href="#hero" className="text-2xl font-black tracking-tight text-white">

          {personal.initials}

        </a> */}

  

<a href="#hero" className="group relative inline-flex items-center justify-center">

  <Monogram size="sm" />

</a>

        {/* desktop links — the active one gets the gold underline */}

        <ul className="hidden items-center gap-8 md:flex">

          {navLinks.map((link) => (

            <li key={link.id}>

              <a

                href={link.url}

                onClick={() => handleNavClick(link.url)}

                className={`relative pb-1.5 text-sm font-medium transition-colors ${

                  active === link.url ? 'text-white' : 'text-slate-300 hover:text-white'

                }`}

              >

                {link.label}

                {active === link.url && (

                  <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-600" />

                )}

              </a>

            </li>

          ))}

        </ul>

  

        <div className="flex items-center gap-2">

          {/* outlined pill — uses personal.resumeUrl (public/Resume.pdf) */}

          <a

            href={personal.resumeUrl}

            download

            className="hidden items-center gap-2 rounded-full border border-amber-400/60 px-5 py-2 text-sm font-medium text-amber-300 transition hover:bg-amber-400/10 md:inline-flex"

          >

            <Download size={16} />

            Download CV

          </a>

  

          {/* hamburger — mobile only */}

          <button

            onClick={() => setMenuOpen(!menuOpen)}

            className="rounded-lg p-2 text-slate-200 hover:bg-white/5 md:hidden"

            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}

          </button>

        </div>

      </nav>
      {/* mobile dropdown */}

      {menuOpen && (

        <div className="border-t border-white/5 bg-[#060402]/95 px-4 pb-4 md:hidden">

          <ul className="flex flex-col gap-1 pt-2">

            {navLinks.map((link) => (

              <li key={link.id}>

                <a

                  href={link.url}

                  onClick={() => handleNavClick(link.url)}

                  className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${

                    active === link.url

                      ? 'bg-amber-400/10 text-amber-300'

                      : 'text-slate-300 hover:bg-white/5'

                  }`}

                >

                  {link.label}

                </a>

              </li>

            ))}

          </ul>

          <a

            href={personal.resumeUrl}
            download
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-amber-400/60 px-5 py-2.5 text-sm font-medium text-amber-300"
          >
            <Download size={16} />
            Download CV
          </a>
        </div>
      )}
    </header>
  );
}