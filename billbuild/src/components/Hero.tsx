import { ArrowRight } from 'lucide-react';
import { ImageSlideshow } from './ImageSlideshow';

interface HeroProps {
  onBookNow: () => void;
}

const heroImages = [
  'https://media.istockphoto.com/id/910215238/photo/new-building-construction-site-scaffolding-and-crane-on-building-site.jpg?s=1024x1024&w=is&k=20&c=GgwQaWvzEq1LPSCidQNUK0cBzTg1hfXhbAD0T6Xecsw=',
  'https://media.istockphoto.com/id/586081576/photo/modern-office-building-with-trees.jpg?s=612x612&w=0&k=20&c=95cSIIQwnHctwcuQcNyf0x3tVMROPlVlGcpEBxLlNRQ=',
  'https://media.istockphoto.com/id/840961704/photo/crane-and-highrise-construction-site.jpg?s=612x612&w=0&k=20&c=U2zgM18kNXHyORnX-VqlopWpY-0kZFqs408ftakKQuk=',
  'https://media.istockphoto.com/id/910215238/photo/new-building-construction-site-scaffolding-and-crane-on-building-site.jpg?s=1024x1024&w=is&k=20&c=GgwQaWvzEq1LPSCidQNUK0cBzTg1hfXhbAD0T6Xecsw=',
  'https://media.istockphoto.com/id/1066713660/photo/residential-development-aerial.jpg?s=612x612&w=0&k=20&c=6eVSlFPzBTn7Uc7Z1aRQPOLbUbg6IoPHaa8iofIaLfA=',
];

export function Hero({ onBookNow }: HeroProps) {
  return (
    <section className="relative bg-slate-900 text-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Building Your Dreams Into
              <span className="text-orange-500"> Reality</span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
              Professional construction services, quality materials supply, and expert architectural design for your next project
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onBookNow}
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:scale-105 flex items-center justify-center gap-2"
              >
                Get Started
                <ArrowRight className="h-5 w-5" />
              </button>
              <a
                href="#services"
                className="border-2 border-white hover:bg-white hover:text-slate-900 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all text-center"
              >
                View Services
              </a>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-2 gap-4 mt-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-orange-500 mb-1">500+</div>
                <div className="text-sm text-gray-300">Projects Completed</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-orange-500 mb-1">15+</div>
                <div className="text-sm text-gray-300">Years Experience</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-orange-500 mb-1">300+</div>
                <div className="text-sm text-gray-300">Happy Clients</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-orange-500 mb-1">50+</div>
                <div className="text-sm text-gray-300">Expert Team</div>
              </div>
            </div>
          </div>

          <div className="h-96 rounded-2xl overflow-hidden shadow-2xl">
            <ImageSlideshow images={heroImages} autoPlay={true} interval={5000} />
          </div>
        </div>
      </div>
    </section>
  );
}
