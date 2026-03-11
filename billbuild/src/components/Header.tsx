import { Building2, Phone, Mail } from 'lucide-react';

interface HeaderProps {
  onBookNow: () => void;
}

export function Header({ onBookNow }: HeaderProps) {
  return (
    <header className="bg-slate-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-3">
            <Building2 className="h-10 w-10 text-orange-500" />
            <div>
              <h1 className="text-2xl font-bold">BillBuild</h1>
              <p className="text-xs text-gray-400">Construction & Supply</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#services" className="hover:text-orange-500 transition-colors">Services</a>
            <a href="#about" className="hover:text-orange-500 transition-colors">About</a>
            <a href="#contact" className="hover:text-orange-500 transition-colors">Contact</a>
            <button
              onClick={onBookNow}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Book Now
            </button>
          </nav>

          <div className="md:hidden">
            <button
              onClick={onBookNow}
              className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
            >
              Book
            </button>
          </div>
        </div>
      </div>

      <div className="bg-slate-800 py-2 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center md:justify-end items-center gap-4 text-sm">
          <a href="tel:+1234567890" className="flex items-center gap-2 hover:text-orange-500 transition-colors">
            <Phone className="h-4 w-4" />
            <span>+254 717 728 990</span>
          </a>
          <a href="mailto:info@billbuild.com" className="flex items-center gap-2 hover:text-orange-500 transition-colors">
            <Mail className="h-4 w-4" />
            <span>info@billbuild.com</span>
          </a>
        </div>
      </div>
    </header>
  );
}
