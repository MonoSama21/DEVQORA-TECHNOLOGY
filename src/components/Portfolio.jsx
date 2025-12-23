import React from 'react'
import { FaExternalLinkAlt, FaGlobe, FaServer, FaCheckCircle } from 'react-icons/fa'

const Portfolio = () => {
  const projects = [
    {
      title: 'E-Commerce Fashion Store',
      category: 'Landing Page',
      description: 'Tienda online con diseño minimalista y alta conversión',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
      icon: <FaGlobe />,
      tags: ['React', 'Tailwind', 'E-commerce']
    },
    {
      title: 'Sistema ERP Empresarial',
      category: 'Sistema Informático',
      description: 'Gestión integral de recursos empresariales',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      icon: <FaServer />,
      tags: ['Node.js', 'PostgreSQL', 'API REST']
    },
    {
      title: 'Testing Suite Automation',
      category: 'Testing Automatizado',
      description: 'Suite completa de pruebas automatizadas E2E',
      image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=600&h=400&fit=crop',
      icon: <FaCheckCircle />,
      tags: ['Cypress', 'Jest', 'CI/CD']
    },
    {
      title: 'Corporate Website',
      category: 'Landing Page',
      description: 'Sitio corporativo con animaciones y diseño moderno',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop',
      icon: <FaGlobe />,
      tags: ['React', 'GSAP', 'SEO']
    },
    {
      title: 'CRM Personalizado',
      category: 'Sistema Informático',
      description: 'Sistema de gestión de clientes con analytics',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop',
      icon: <FaServer />,
      tags: ['Vue.js', 'MongoDB', 'Dashboard']
    },
    {
      title: 'QA Automation Framework',
      category: 'Testing Automatizado',
      description: 'Framework de testing con reportes detallados',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop',
      icon: <FaCheckCircle />,
      tags: ['Selenium', 'Python', 'Allure']
    }
  ]

  return (
    <section id="portafolio" className="py-20 relative">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary-400 font-semibold text-sm uppercase tracking-wider">Nuestro Trabajo</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-4">
            Proyectos que <span className="text-gradient">Inspiran</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Descubre algunos de los proyectos exitosos que hemos desarrollado para nuestros clientes
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative glass-effect rounded-3xl overflow-hidden hover:scale-[1.03] transition-all duration-500 hover:shadow-2xl hover:shadow-primary-500/30"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>
                <div className="absolute top-4 right-4 glass-effect-strong p-4 rounded-2xl text-white text-xl group-hover:scale-110 transition-transform duration-500">
                  {project.icon}
                </div>
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary-500/30 to-accent-500/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="text-primary-400 text-xs font-bold uppercase tracking-wider">{project.category}</span>
                <h3 className="text-xl font-bold text-white mt-3 mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary-400 group-hover:to-accent-400 transition-all duration-300">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-5 group-hover:text-gray-300 transition-colors">{project.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 glass-effect text-gray-300 text-xs rounded-full font-medium group-hover:bg-white/20 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <button className="flex items-center text-primary-400 font-bold text-sm hover:text-primary-300 transition-all group-hover:translate-x-2 duration-300">
                  Ver detalles
                  <FaExternalLinkAlt className="ml-2 text-xs" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Text */}
        <div className="text-center mt-12">
          <p className="text-gray-400 text-lg">
            ¿Listo para ser nuestro próximo caso de éxito?{' '}
            <a href="#contacto" className="text-primary-400 font-semibold hover:underline">
              Contáctanos ahora
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

export default Portfolio
