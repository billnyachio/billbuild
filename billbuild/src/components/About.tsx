import { Award, Shield, Users, Clock } from 'lucide-react';

export function About() {
  const features = [
    {
      icon: Award,
      title: 'Quality Assurance',
      description: 'Certified professionals delivering excellence in every project',
    },
    {
      icon: Shield,
      title: 'Licensed & Insured',
      description: 'Full licensing and comprehensive insurance coverage',
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Skilled craftsmen and experienced project managers',
    },
    {
      icon: Clock,
      title: 'Timely Delivery',
      description: 'On-time completion with efficient project management',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Building Excellence Since 2020.
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              BuildPro is a leading construction and supply company committed to delivering exceptional results. With over 15 years of experience, we've established ourselves as trusted partners for residential and commercial projects.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our team combines traditional craftsmanship with modern technology to ensure every project meets the highest standards of quality, safety, and sustainability.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.title} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="bg-orange-100 rounded-lg w-12 h-12 flex items-center justify-center">
                        <Icon className="h-6 w-6 text-orange-500" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 mb-1">{feature.title}</h3>
                      <p className="text-sm text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Construction site"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-orange-500 text-white p-8 rounded-xl shadow-xl">
              <div className="text-5xl font-bold mb-2">15+</div>
              <div className="text-lg">Years of Excellence</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
