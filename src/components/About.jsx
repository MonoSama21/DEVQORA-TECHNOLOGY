import React from 'react'
import { FaCheckCircle, FaUsers, FaLightbulb, FaAward } from 'react-icons/fa'

const About = () => {
  const values = [
    {
      icon: <FaCheckCircle className="text-3xl text-primary-400" />,
      title: 'Calidad',
      description: 'Nos comprometemos con la excelencia en cada proyecto'
    },
    {
      icon: <FaLightbulb className="text-3xl text-accent-500" />,
      title: 'Innovación',
      description: 'Utilizamos las últimas tecnologías del mercado'
    },
    {
      icon: <FaUsers className="text-3xl text-primary-400" />,
      title: 'Colaboración',
      description: 'Trabajamos de la mano con nuestros clientes'
    },
    {
      icon: <FaAward className="text-3xl text-accent-500" />,
      title: 'Experiencia',
      description: 'Años de trayectoria en el desarrollo de software'
    }
  ]

  return (
    <section id="nosotros" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <span className="text-primary-400 font-semibold text-sm uppercase tracking-wider">Sobre Nosotros</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-6">
              Transformamos Ideas en{' '}
              <span className="text-gradient">Realidad Digital</span>
            </h2>
            <p className="text-gray-400 text-lg mb-6 leading-relaxed">
              En <span className="text-primary-400 font-semibold">DEVQORA</span>, somos un equipo de expertos apasionados por la tecnología y el desarrollo de soluciones innovadoras. Nos especializamos en crear experiencias digitales que impulsan el crecimiento de tu negocio.
            </p>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Con años de experiencia en el mercado, hemos ayudado a numerosas empresas a alcanzar sus objetivos mediante landing pages de alta conversión, sistemas informáticos robustos y testing automatizado que garantiza la calidad del software.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="group glass-effect-strong rounded-2xl p-6 hover:scale-105 transition-all duration-500 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <h4 className="relative text-4xl font-black text-primary-400 mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>30+</h4>
                <p className="relative text-gray-300 text-sm font-medium">Proyectos Entregados</p>
              </div>
              <div className="group glass-effect-strong rounded-2xl p-6 hover:scale-105 transition-all duration-500 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-accent-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <h4 className="relative text-4xl font-black text-accent-400 mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>50+</h4>
                <p className="relative text-gray-300 text-sm font-medium">Clientes Satisfechos</p>
              </div>
            </div>

            <a
              href="#contacto"
              className="group inline-flex items-center bg-gradient-to-r from-primary-500 via-accent-500 to-primary-600 text-white px-10 py-5 rounded-full text-lg font-bold hover:shadow-2xl hover:shadow-primary-500/50 hover:scale-105 transition-all duration-500"
            >
              Trabajemos Juntos
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>

          {/* Right Content - Values */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="group relative glass-effect rounded-3xl p-6 hover:scale-105 transition-all duration-500 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-accent-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <div className="bg-gradient-to-br from-primary-500/20 to-accent-500/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary-400 group-hover:to-accent-400 transition-all duration-300">{value.title}</h3>
                  <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
