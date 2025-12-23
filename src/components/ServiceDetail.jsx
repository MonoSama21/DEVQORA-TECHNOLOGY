import React, { useEffect } from 'react'
import { FaTimes, FaCheck, FaClock, FaChartLine } from 'react-icons/fa'

const ServiceDetail = ({ service, onClose }) => {
  useEffect(() => {
    // Bloquear scroll del body cuando el modal está abierto
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [])

  if (!service) return null

  const serviceDetails = {
    'Landing Pages': {
      fullDescription: 'Diseñamos y desarrollamos landing pages de alto impacto que transforman visitantes en clientes. Cada página está optimizada para maximizar conversiones y ofrecer una experiencia de usuario excepcional.',
      benefits: [
        'Diseño responsive adaptado a todos los dispositivos',
        'Optimización SEO para mejor posicionamiento en buscadores',
        'Tiempos de carga ultra rápidos (< 2 segundos)',
        'Integración con herramientas de analytics',
        'Formularios de contacto optimizados',
        'A/B testing para maximizar conversiones',
        'Hosting y dominio por primer año incluido',
        'Soporte técnico por 3 meses'
      ],
      process: [
        { step: 1, title: 'Consulta Inicial', description: 'Entendemos tus objetivos y audiencia objetivo' },
        { step: 2, title: 'Diseño UX/UI', description: 'Creamos prototipos y wireframes personalizados' },
        { step: 3, title: 'Desarrollo', description: 'Programamos con las últimas tecnologías' },
        { step: 4, title: 'Testing & Lanzamiento', description: 'Probamos y publicamos tu landing page' }
      ],
      deliveryTime: '2-3 semanas',
      technologies: ['React', 'Next.js', 'Tailwind CSS', 'Vercel', 'Google Analytics'],
      pricing: 'Desde $500 USD',
      caseStudy: 'Incremento promedio del 150% en conversiones para nuestros clientes'
    },
    'Sistemas Informáticos': {
      fullDescription: 'Desarrollamos sistemas informáticos robustos y escalables que automatizan procesos empresariales, mejoran la productividad y facilitan la toma de decisiones basada en datos.',
      benefits: [
        'Arquitectura escalable y modular',
        'Seguridad de nivel empresarial',
        'Integración con sistemas existentes',
        'Base de datos optimizada',
        'API RESTful para integraciones',
        'Dashboard de administración intuitivo',
        'Reportes y analytics en tiempo real',
        'Capacitación del personal incluida',
        'Mantenimiento por 6 meses'
      ],
      process: [
        { step: 1, title: 'Análisis de Requerimientos', description: 'Documentamos todos los procesos y necesidades' },
        { step: 2, title: 'Arquitectura del Sistema', description: 'Diseñamos la estructura técnica óptima' },
        { step: 3, title: 'Desarrollo Iterativo', description: 'Construimos por módulos con feedback continuo' },
        { step: 4, title: 'Implementación', description: 'Desplegamos y capacitamos a tu equipo' }
      ],
      deliveryTime: '2-6 meses',
      technologies: ['Node.js', 'PostgreSQL', 'Docker', 'AWS', 'React', 'TypeScript'],
      pricing: 'Desde $3,000 USD',
      caseStudy: 'Reducción del 60% en tiempo de procesos administrativos'
    },
    'Testing Automatizado': {
      fullDescription: 'Implementamos suites completas de testing automatizado que garantizan la calidad de tu software, reducen bugs en producción y aceleran los ciclos de desarrollo.',
      benefits: [
        'Detección temprana de errores',
        'Reducción de bugs en producción (hasta 80%)',
        'Cobertura de código completa',
        'Tests end-to-end automatizados',
        'Integración con CI/CD',
        'Reportes detallados con capturas y videos',
        'Documentación completa de test cases',
        'Capacitación en mejores prácticas para mantenimiento de scripts'
      ],
      process: [
        { step: 1, title: 'Auditoría Inicial', description: 'Evaluamos tu código y procesos actuales' },
        { step: 2, title: 'Estrategia de Testing', description: 'Definimos cobertura y herramientas' },
        { step: 3, title: 'Implementación', description: 'Desarrollamos y configuramos los tests' },
        { step: 4, title: 'CI/CD Setup', description: 'Automatizamos la ejecución de tests' },
        { step: 5, title: 'Capacitación', description: 'Entrenamos a tu equipo para mantener los tests' }
      ],
      deliveryTime: '3-6 semanas (Depende del tamaño del proyecto)',
      technologies: ['Playwright', 'Selenium', 'GitHub Actions', 'Allure Reports', 'Karate DSL'],
      pricing: 'Desde $1,500 USD',
      caseStudy: 'Reducción del 75% en tiempo de QA manual'
    }
  }

  const detail = serviceDetails[service.title]

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 animate-fadeIn" style={{ margin: 0 }}>
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/95 backdrop-blur-md"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto glass-effect-strong rounded-3xl p-8 md:p-12 animate-slideUp shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-12 h-12 glass-effect rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-red-500/20 transition-all duration-300"
        >
          <FaTimes className="text-xl" />
        </button>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <div className={`bg-gradient-to-br ${service.gradient} p-4 rounded-2xl text-white mr-4`}>
              {service.icon}
            </div>
            <div>
              <h2 className="text-4xl font-black text-white mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                {service.title}
              </h2>
              <p className="text-gray-400">{detail.fullDescription}</p>
            </div>
          </div>

          {/* Quick Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="glass-effect rounded-2xl p-4">
              <FaClock className="text-2xl text-primary-400 mb-2" />
              <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Tiempo de Entrega</p>
              <p className="text-white font-bold">{detail.deliveryTime}</p>
            </div>
            <div className="glass-effect rounded-2xl p-4">
              <FaChartLine className="text-2xl text-primary-400 mb-2" />
              <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Resultado</p>
              <p className="text-white font-bold text-sm">{detail.caseStudy}</p>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-white mb-4">¿Qué Incluye?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {detail.benefits.map((benefit, idx) => (
              <div key={idx} className="flex items-start glass-effect rounded-xl p-4 hover:scale-105 transition-transform duration-300">
                <div className="bg-green-500/20 p-2 rounded-lg mr-3 flex-shrink-0">
                  <FaCheck className="text-green-400 text-sm" />
                </div>
                <span className="text-gray-300 text-sm">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Process */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-white mb-6">Nuestro Proceso</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {detail.process.map((item, idx) => (
              <div key={idx} className="relative glass-effect rounded-2xl p-6 hover:scale-105 transition-all duration-300">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {item.step}
                </div>
                <h4 className="text-white font-bold mb-2 mt-2">{item.title}</h4>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Technologies */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-white mb-4">Tecnologías que Usamos</h3>
          <div className="flex flex-wrap gap-3">
            {detail.technologies.map((tech, idx) => (
              <span 
                key={idx}
                className="glass-effect-strong px-6 py-3 rounded-full text-white font-semibold hover:scale-110 transition-transform duration-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#contacto"
            onClick={onClose}
            className="flex-1 bg-gradient-to-r from-primary-500 via-accent-500 to-primary-600 text-white px-8 py-5 rounded-xl text-center font-bold hover:shadow-2xl hover:shadow-primary-500/50 hover:scale-105 transition-all duration-500"
          >
            Solicitar Cotización
          </a>
          <button
            onClick={onClose}
            className="glass-effect-strong text-white px-8 py-5 rounded-xl font-bold hover:bg-white/20 transition-all duration-300"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  )
}

export default ServiceDetail
