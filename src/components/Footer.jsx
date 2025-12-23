import React from 'react'
import { FaGithub, FaLinkedin, FaTwitter, FaFacebook, FaHeart } from 'react-icons/fa'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    servicios: [
      { name: 'Landing Pages', href: '#servicios' },
      { name: 'Sistemas Informáticos', href: '#servicios' },
      { name: 'Testing Automatizado', href: '#servicios' },
    ],
    empresa: [
      { name: 'Sobre Nosotros', href: '#nosotros' },
      { name: 'Portafolio', href: '#portafolio' },
      { name: 'Contacto', href: '#contacto' },
    ],
  }

  const socialLinks = [
    { icon: <FaGithub />, href: '#', label: 'GitHub' },
    { icon: <FaLinkedin />, href: '#', label: 'LinkedIn' },
    { icon: <FaTwitter />, href: '#', label: 'Twitter' },
    { icon: <FaFacebook />, href: '#', label: 'Facebook' },
  ]

  return (
    <footer className="bg-slate-900/50 backdrop-blur-sm border-t border-white/10 pt-16 pb-8">
      <div className="container mx-auto px-6">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold text-gradient mb-4">DEVQORA</h3>
            <p className="text-gray-400 mb-6">
              Transformando ideas en soluciones digitales innovadoras y de alta calidad.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="bg-white/10 p-3 rounded-lg text-gray-400 hover:text-primary-400 hover:bg-white/20 transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-4">Servicios</h4>
            <ul className="space-y-2">
              {footerLinks.servicios.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-4">Empresa</h4>
            <ul className="space-y-2">
              {footerLinks.empresa.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-4">Contacto</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="mailto:yrvin21pachas2004@gmail.com" className="hover:text-primary-400 transition-colors">
                  yrvin21pachas2004@gmail.com
                </a>
              </li>
              <li>+51 944 405 449</li>
              <li>Lima, Perú</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} DEVQORA. Todos los derechos reservados.
            </p>
            <p className="text-gray-400 text-sm flex items-center">
              Hecho con <FaHeart className="text-red-500 mx-1" /> por DEVQORA
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
