import { ArrowRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Modern Office Complex',
    category: 'Commercial',
    description: 'State-of-the-art office building with sustainable design and smart building systems.',
    image: 'https://media.istockphoto.com/id/164478916/photo/colorful-corporate-building-at-fall.jpg?s=612x612&w=0&k=20&c=J6vvhlzkfi5F0uDZ9pFCCnO7WlLSnGtkwCzNWQIiLz8=',
    year: '2023',
  },
  {
    id: 2,
    title: 'Residential Complex',
    category: 'Residential',
    description: 'Multi-unit residential complex with modern amenities and eco-friendly features.',
    image: 'https://media.istockphoto.com/id/1002692954/photo/new-modern-building.jpg?s=612x612&w=0&k=20&c=XqahQOvtYvjrbxX61GeJzMM9YlwEhJ8wuRBxQoxTs7Q=',
    year: '2023',
  },
  {
    id: 3,
    title: 'Shopping Mall Renovation',
    category: 'Commercial',
    description: 'Complete renovation of shopping mall with contemporary design and expanded capacity.',
    image: 'https://media.istockphoto.com/id/1307848495/video/taped-off-seating-covid-mall.avif?s=640x640&k=20&c=QQmA4itkJuwNkwrKAzhP-0oqu6BHD-FtbE7q__jxSpg=',
    year: '2022',
  },
  {
    id: 4,
    title: 'Industrial Warehouse',
    category: 'Industrial',
    description: 'Large-scale warehouse construction with efficient logistics design and safety compliance.',
    image: 'https://media.istockphoto.com/id/2182205419/photo/interior-of-a-warehouse-3d-illustration.jpg?s=612x612&w=0&k=20&c=Mpx-gQ3VgawCCxb_iDx1EKR6LdLUGlV9j6j1N3ld5W4=',
    year: '2022',
  },
  {
    id: 5,
    title: 'Hospital Expansion',
    category: 'Healthcare',
    description: 'New wing addition to major hospital with advanced medical facilities and patient care areas.',
    image: 'https://media.istockphoto.com/id/1314329972/photo/science-laboratory.jpg?s=612x612&w=0&k=20&c=jbzOU5QyRmDdB2gWuWHNL3fTeJ3pE9SXyjeQct_9DTU=',
    year: '2023',
  },
  {
    id: 6,
    title: 'Urban Development Project',
    category: 'Mixed-Use',
    description: 'Mixed-use development combining residential, commercial, and recreational spaces.',
    image: 'https://media.istockphoto.com/id/1066713660/photo/residential-development-aerial.jpg?s=612x612&w=0&k=20&c=6eVSlFPzBTn7Uc7Z1aRQPOLbUbg6IoPHaa8iofIaLfA=',
    year: '2023',
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Showcase of our completed projects across residential, commercial, and industrial sectors
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="relative h-64 overflow-hidden bg-gray-200">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-slate-900 flex-1">{project.title}</h3>
                  <span className="text-gray-500 text-sm font-semibold">{project.year}</span>
                </div>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {project.description}
                </p>
                <button className="flex items-center gap-2 text-orange-500 hover:text-orange-600 font-semibold transition-colors">
                  View Details
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold transition-colors">
            View All Projects
          </button>
        </div>
      </div>
    </section>
  );
}
