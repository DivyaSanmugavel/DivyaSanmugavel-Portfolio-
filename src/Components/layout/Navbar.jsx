// src/Components/layout/Navbar.jsx
import { useState } from 'react';
import { Menu, X } from 'lucide-react'; // UI icons — still exist in lucide-react v1

// ONE import pulls in all three exports from src/data/personal.js:
// `personal` (one object), `navLinks` + `socialLinks` (arrays of objects).
// Path: from src/Components/layout/ go UP 2 levels to src/, then into data/.
import { personal, navLinks, socialLinks } from '../../data/personal';

// 'export default function' — NOT 'export default Navbar()'.
// Writing Navbar() would CALL the component immediately, run useState
// outside React ("Invalid hook call" crash) and export a DOM node
// instead of a component. React must be the one calling it.

export default function Navbar() {
  // one state per concern: menu visibility + which link is highlighted
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('#hero'); // must match navLinks[0].url

  const handleNavClick = (url) => {
    setActive(url);      // highlights the clicked link (string comparison)
    setMenuOpen(false);  // closes the mobile menu after tapping a link
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">

        {/* LOGO — fields of the `personal` OBJECT, used directly.
            `personal.logoText || personal.name` is a fallback chain:
            if logoText were ever empty, the real name shows instead. */}
        <a href="#hero" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
            {personal.initials}
          </span>
          <span className="text-lg font-semibold text-white">
            {personal.logoText || personal.name}
          </span>
        </a>

        {/* DESKTOP LINKS — navLinks is an ARRAY OF OBJECTS, so we .map()
            it into <li>/<a> pairs. Each object -> one link:
            link.url -> href, link.label -> text, link.id -> React key.
            `key` is required by React when rendering lists. */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.url}
                onClick={() => handleNavClick(link.url)}
                className={`text-sm font-medium transition-colors hover:text-indigo-400 ${
                  active === link.url ? 'text-indigo-400' : 'text-slate-300'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* SOCIALS — destructure each object. Renaming `icon` to `Icon`
            (capital I) is what lets us render it as a JSX COMPONENT:
            <Icon size={18} />. A lowercase name would be treated as a
            plain HTML tag and render nothing. */}
        <div className="hidden items-center gap-2 md:flex">
          {socialLinks.map(({ id, label, url, icon: Icon }) => (
            <a
              key={id}
              href={url}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              title={label}
              className="rounded-lg p-2 text-slate-300 transition-colors hover:bg-slate-800 hover:text-indigo-400"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>

        {/* HAMBURGER — Menu/X icons straight from lucide-react */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-slate-200 hover:bg-slate-800 md:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* MOBILE DROPDOWN — the same two arrays, mapped again */}
      {menuOpen && (
        <div className="border-t border-slate-800 bg-slate-950 px-4 pb-4 md:hidden">
          <ul className="flex flex-col gap-1 pt-2">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.url}
                  onClick={() => handleNavClick(link.url)}
                  className={`block rounded-lg px-3 py-2 text-sm font-medium ${
                    active === link.url
                      ? 'bg-slate-800 text-indigo-400'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex gap-2 pt-3">
            {socialLinks.map(({ id, label, url, icon: Icon }) => (
              <a
                key={id}
                href={url}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                title={label}
                className="rounded-lg p-2 text-slate-300 hover:bg-slate-800 hover:text-indigo-400"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}