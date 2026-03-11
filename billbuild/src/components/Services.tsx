import { Building, Package, PenTool, HardHat, Truck, Ruler } from 'lucide-react';

interface ServicesProps {
  onBookService: (serviceName: string) => void;
}

const services = [
  {
    icon: Building,
    title: 'Construction Services',
    description: 'Complete construction solutions from residential homes to commercial buildings with experienced craftsmen.',
    features: ['New Construction', 'Renovations', 'Extensions', 'Commercial Projects'],
  },
  {
    icon: Package,
    title: 'Materials Supply',
    description: 'High-quality construction materials delivered to your site. Competitive prices and reliable delivery.',
    features: ['Cement & Concrete', 'Steel & Metals', 'Timber & Wood', 'Finishing Materials'],
  },
  {
    icon: PenTool,
    title: 'Architectural Design',
    description: 'Professional architectural services to bring your vision to life with innovative and functional designs.',
    features: ['3D Modeling', 'Floor Plans', 'Structural Design', 'Interior Design'],
  },
  {
    icon: HardHat,
    title: 'Project Management',
    description: 'End-to-end project management ensuring timely delivery and quality control throughout construction.',
    features: ['Planning & Scheduling', 'Quality Control', 'Budget Management', 'Site Supervision'],
  },
  {
    icon: Truck,
    title: 'Equipment Rental',
    description: 'Wide range of construction equipment available for rent with flexible terms and competitive rates.',
    features: ['Heavy Machinery', 'Power Tools', 'Safety Equipment', 'Transport Services'],
  },
  {
    icon: Ruler,
    title: 'Consultation & Planning',
    description: 'Expert consultation for your construction project from concept to completion with detailed planning.',
    features: ['Site Assessment', 'Feasibility Studies', 'Cost Estimation', 'Building Permits'],
  },
];

export function Services({ onBookService }: ServicesProps) {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive construction solutions tailored to meet your specific needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
              >
                <div className="p-8">
                  <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mb-6 group-hover:bg-orange-500 transition-colors">
                    <Icon className="h-8 w-8 text-orange-500 group-hover:text-white transition-colors" />
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center text-gray-700">
                        <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-3"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => onBookService(service.title)}
                    className="w-full bg-slate-900 hover:bg-orange-500 text-white py-3 rounded-lg font-semibold transition-colors"
                  >
                    Book Service
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
