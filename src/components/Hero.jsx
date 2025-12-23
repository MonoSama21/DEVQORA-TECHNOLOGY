import React from 'react'
import { FaRocket, FaCode, FaChartLine } from 'react-icons/fa'

const Hero = () => {
  return (
    <section id="inicio" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-primary-500/20 to-transparent rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-gradient-to-br from-accent-500/20 to-transparent rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-primary-500/5 to-accent-500/5 rounded-full blur-3xl animate-float"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-primary-500/10 border border-primary-500/30 rounded-full mb-8">
            <FaRocket className="text-primary-400 mr-2" />
            <span className="text-primary-300 text-sm">Transformando ideas en soluciones digitales</span>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Bienvenido a{' '}
            <span className="text-gradient relative inline-block">
              DEVQORA
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"></div>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto">
            Especialistas en Desarrollo Web, Sistemas Informáticos y Testing Automatizado
          </p>
          
          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
            Llevamos tu negocio al siguiente nivel con soluciones tecnológicas innovadoras y de alta calidad
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a
              href="#servicios"
              className="group relative bg-gradient-to-r from-primary-500 via-accent-500 to-primary-600 text-white px-10 py-5 rounded-full text-lg font-bold hover:shadow-2xl hover:shadow-primary-500/50 hover:scale-105 transition-all duration-500 overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center">
                Ver Servicios
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-accent-600 to-primary-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </a>
            <a
              href="#contacto"
              className="group relative glass-effect-strong text-white px-10 py-5 rounded-full text-lg font-bold hover:bg-white/20 hover:scale-105 transition-all duration-500 overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center">
                Contactar Ahora
                <svg className="w-5 h-5 ml-2 group-hover:rotate-45 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="group relative glass-effect-strong rounded-2xl p-8 hover:scale-105 transition-all duration-500 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="bg-gradient-to-br from-primary-500/20 to-primary-600/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-500">
                  <FaCode className="text-3xl text-primary-400" />
                </div>
                <h3 className="text-4xl font-black text-white mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>30+</h3>
                <p className="text-gray-300 font-medium">Proyectos Completados</p>
              </div>
            </div>
            <div className="group relative glass-effect-strong rounded-2xl p-8 hover:scale-105 transition-all duration-500 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-accent-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="bg-gradient-to-br from-accent-500/20 to-accent-600/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-500">
                  <FaChartLine className="text-3xl text-accent-400" />
                </div>
                <h3 className="text-4xl font-black text-white mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>98%</h3>
                <p className="text-gray-300 font-medium">Satisfacción del Cliente</p>
              </div>
            </div>
            <div className="group relative glass-effect-strong rounded-2xl p-8 hover:scale-105 transition-all duration-500 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="bg-gradient-to-br from-primary-500/20 to-primary-600/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-500">
                  <FaRocket className="text-3xl text-primary-400" />
                </div>
                <h3 className="text-4xl font-black text-white mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>5+</h3>
                <p className="text-gray-300 font-medium">Años de Experiencia</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
