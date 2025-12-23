import React, { useState } from 'react'
import { FaLaptopCode, FaServer, FaRobot, FaArrowRight } from 'react-icons/fa'
import ServiceDetail from './ServiceDetail'

const Services = () => {
  const [selectedService, setSelectedService] = useState(null)
  const services = [
    {
      icon: <FaLaptopCode className="text-5xl text-primary-400" />,
      title: 'Landing Pages',
      description: 'Creamos páginas web atractivas y optimizadas que convierten visitantes en clientes. Diseño responsive, carga rápida y SEO optimizado.',
      features: ['Diseño Moderno', 'SEO Optimizado', 'Responsive Design', 'Alta Conversión'],
      gradient: 'from-primary-500 to-primary-600'
    },
    {
      icon: <FaServer className="text-5xl text-accent-500" />,
      title: 'Sistemas Informáticos',
      description: 'Desarrollamos sistemas robustos y escalables adaptados a las necesidades de tu negocio. Desde ERP hasta aplicaciones personalizadas.',
      features: ['Arquitectura Escalable', 'Seguridad Avanzada', 'Integración de APIs', 'Mantenimiento Continuo'],
      gradient: 'from-accent-500 to-accent-600'
    },
    {
      icon: <FaRobot className="text-5xl text-primary-400" />,
      title: 'Testing Automatizado',
      description: 'Garantizamos la calidad de tu software con testing automatizado. Reducimos errores y mejoramos la confiabilidad de tus aplicaciones.',
      features: ['Tests End-to-End', 'CI/CD Integration', 'Reportes Detallados', 'Cobertura Completa'],
      gradient: 'from-primary-500 to-accent-500'
    },
  ]

  return (
    <section id="servicios" className="py-20 relative">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary-400 font-semibold text-sm uppercase tracking-wider">Nuestros Servicios</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-4">
            Soluciones Tecnológicas <span className="text-gradient">A Medida</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Ofrecemos servicios especializados para llevar tu negocio al siguiente nivel digital
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative glass-effect rounded-3xl p-8 hover:scale-[1.03] transition-all duration-500 hover:shadow-2xl hover:shadow-primary-500/30 overflow-hidden"
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 via-accent-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Icon */}
              <div className="relative z-10 mb-6 bg-gradient-to-br from-primary-500/10 to-accent-500/10 w-20 h-20 rounded-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="relative z-10 text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary-400 group-hover:to-accent-400 transition-all duration-300">
                {service.title}
              </h3>

              {/* Description */}
              <p className="relative z-10 text-gray-400 mb-6 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                {service.description}
              </p>

              {/* Features */}
              <ul className="relative z-10 space-y-3 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-300 group-hover:text-white transition-colors duration-300">
                    <div className="bg-primary-500/20 p-1.5 rounded-lg mr-3">
                      <FaArrowRight className="text-primary-400 text-xs" />
                    </div>
                    <span className="text-sm font-medium">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button 
                onClick={() => setSelectedService(service)}
                className={`relative z-10 w-full bg-gradient-to-r ${service.gradient} text-white py-4 rounded-xl font-bold hover:shadow-xl hover:shadow-primary-500/50 transition-all duration-500 hover:scale-105 flex items-center justify-center`}
              >
                Saber Más
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-400 mb-4">¿No encuentras lo que buscas?</p>
          <a
            href="#contacto"
            className="inline-flex items-center px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-full border-2 border-white/20 hover:bg-white/20 hover:scale-105 transition-all duration-300"
          >
            Cuéntanos tu proyecto
            <FaArrowRight className="ml-2" />
          </a>
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <ServiceDetail 
          service={selectedService} 
          onClose={() => setSelectedService(null)} 
        />
      )} 
    </section>
  )
}

export default Services
