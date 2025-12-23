import React, { useState, useRef } from 'react'
import { FaPaperPlane, FaPhone, FaEnvelope, FaMapMarkerAlt, FaCheckCircle } from 'react-icons/fa'

const Contact = () => {
  const formRef = useRef()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      // Usando FormSubmit.co - servicio gratuito sin configuración
      const response = await fetch('https://formsubmit.co/yrvin21pachas2004@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          // Datos del formulario
          name: formData.name,
          email: formData.email,
          phone: formData.phone || 'No proporcionado',
          service: formData.service,
          message: formData.message,
          
          // PERSONALIZACIÓN DEL EMAIL
          // Cambia el asunto del email que recibes
          _subject: `🔔 Nuevo Lead DEVQORA - ${formData.service} | ${formData.name}`,
          
          // Formato del email: 'table' (tabla) o 'box' (cajas)
          _template: 'table',
          
          // Desactiva captcha
          _captcha: 'false',
          
          // Campos adicionales personalizados (opcionales)
          'Fecha de contacto': new Date().toLocaleDateString('es-PE'),
          'Hora de contacto': new Date().toLocaleTimeString('es-PE'),
          'Origen': 'Sitio Web DEVQORA'
        })
      })

      if (response.ok) {
        setSubmitStatus('success')
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: '',
          message: ''
        })
      } else {
        throw new Error('Error en el envío')
      }
    } catch (error) {
      console.error('Error al enviar el formulario:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setSubmitStatus(null), 5000)
    }
  }

  return (
    <section id="contacto" className="py-20 relative">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary-400 font-semibold text-sm uppercase tracking-wider">Contacto</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-4">
            ¿Listo para <span className="text-gradient">Comenzar?</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Cuéntanos sobre tu proyecto y te responderemos en menos de 24 horas
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">Información de Contacto</h3>
            <p className="text-gray-400 mb-8">
              Estamos aquí para ayudarte a transformar tus ideas en realidad. No dudes en contactarnos por cualquiera de estos medios.
            </p>

            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-primary-500/10 p-4 rounded-lg mr-4">
                  <FaEnvelope className="text-2xl text-primary-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Email</h4>
                  <a href="mailto:yrvin21pachas2004@gmail.com" className="text-gray-400 hover:text-primary-400 transition-colors">
                    yrvin21pachas2004@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-primary-500/10 p-4 rounded-lg mr-4">
                  <FaPhone className="text-2xl text-primary-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Teléfono</h4>
                  <p className="text-gray-400">+51 944 405 449</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-primary-500/10 p-4 rounded-lg mr-4">
                  <FaMapMarkerAlt className="text-2xl text-primary-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Ubicación</h4>
                  <p className="text-gray-400">Lima, Perú</p>
                </div>
              </div>
            </div>

            {/* Social Proof */}
            <div className="mt-8 bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <div className="flex items-center mb-4">
                <FaCheckCircle className="text-green-400 text-2xl mr-3" />
                <h4 className="text-white font-semibold">Respuesta Rápida</h4>
              </div>
              <p className="text-gray-400 text-sm">
                Nos comprometemos a responder tu consulta en menos de 24 horas hábiles.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-effect-strong rounded-3xl p-10 border border-white/20 hover:border-primary-500/30 transition-all duration-500">
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-white font-bold mb-3 text-sm uppercase tracking-wider">
                  Nombre Completo *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 glass-effect rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-300"
                  placeholder="Juan Pérez"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-white font-bold mb-3 text-sm uppercase tracking-wider">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 glass-effect rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-300"
                  placeholder="juan@ejemplo.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-white font-bold mb-3 text-sm uppercase tracking-wider">
                  Teléfono
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-5 py-4 glass-effect rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-300"
                  placeholder="+51 999 999 999"
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-white font-bold mb-3 text-sm uppercase tracking-wider">
                  Servicio de Interés *
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 glass-effect rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-300"
                >
                  <option value="" className="bg-slate-800">Selecciona un servicio</option>
                  <option value="landing-page" className="bg-slate-800">Landing Page</option>
                  <option value="sistema-informatico" className="bg-slate-800">Sistema Informático</option>
                  <option value="testing-automatizado" className="bg-slate-800">Testing Automatizado</option>
                  <option value="otro" className="bg-slate-800">Otro</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-white font-bold mb-3 text-sm uppercase tracking-wider">
                  Mensaje *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full px-5 py-4 glass-effect rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-300 resize-none"
                  placeholder="Cuéntanos sobre tu proyecto..."
                ></textarea>
              </div>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <div className="bg-green-500/20 border border-green-500/50 text-green-300 px-4 py-3 rounded-lg flex items-center">
                  <FaCheckCircle className="mr-2" />
                  ¡Mensaje enviado con éxito! Te contactaremos pronto.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="bg-red-500/20 border border-red-500/50 text-red-300 px-4 py-3 rounded-lg">
                  Error al enviar el mensaje. Por favor, intenta nuevamente o contáctanos directamente por email.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="group w-full bg-gradient-to-r from-primary-500 via-accent-500 to-primary-600 text-white px-10 py-5 rounded-xl text-lg font-bold hover:shadow-2xl hover:shadow-primary-500/50 hover:scale-[1.02] transition-all duration-500 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-accent-600 to-primary-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                {isSubmitting ? (
                  <span className="relative z-10 flex items-center">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                    Enviando...
                  </span>
                ) : (
                  <span className="relative z-10 flex items-center">
                    Enviar Mensaje
                    <FaPaperPlane className="ml-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </span>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
