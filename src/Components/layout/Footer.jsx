import { navLinks, personal } from '../../data/personal';
import SocialLinks from '../common/SocialLinks';
import Monogram from '../ui/Monogram';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {

  return (
    <footer className="border-t border-amber-500/15 bg-[#070401]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3.5">
          <a href="#home" aria-label="Back to top" className="group inline-flex items-center">
            <Monogram size="sm" />
          </a>
          <div>
            <p className="text-sm font-semibold tracking-wide text-white">
              {personal.name}
            </p>
            <p className="text-xs text-slate-400">{personal.role}</p>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.url}
              className="text-sm text-slate-400 transition-colors hover:text-amber-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <SocialLinks />
      </div>

      <div className="border-t border-white/[0.06] py-4 text-center text-xs text-slate-500">
        © {CURRENT_YEAR} {personal.name}. Built with React &amp; Tailwind CSS.
      </div>
    </footer>
  );
}
