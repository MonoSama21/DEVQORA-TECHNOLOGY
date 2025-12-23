# DEVQORA - Sitio Web de Consultoría

Sitio web profesional para DEVQORA, empresa especializada en desarrollo de Landing Pages, Sistemas Informáticos y Testing Automatizado.

## 🚀 Tecnologías Utilizadas

- **React 18** - Biblioteca de JavaScript para interfaces de usuario
- **Vite** - Herramienta de construcción rápida
- **Tailwind CSS** - Framework de CSS utility-first
- **FormSubmit** - Servicio gratuito para envío de emails desde formularios
- **React Icons** - Biblioteca de iconos

## 📋 Características

- ✨ Diseño moderno y profesional
- 📱 Completamente responsive
- 🎨 Animaciones y transiciones suaves
- 📧 Formulario de contacto funcional
- ⚡ Carga rápida y optimizada
- 🎯 SEO friendly

## 🛠️ Instalación

1. Instalar las dependencias:
```bash
npm install
```

2. El formulario de contacto está configurado con **FormSubmit.co**:
   - ✅ Ya está configurado y funcionando
   - ✅ No requiere registro ni configuración adicional
   - ✅ Los mensajes se envían directamente a: yrvin21pachas2004@gmail.com
   - ⚠️ **IMPORTANTE**: La primera vez que alguien envíe el formulario, FormSubmit enviará un email de confirmación a tu correo. Debes hacer clic en el enlace de confirmación para activar el formulario.

## 🚀 Uso

### Modo Desarrollo
```bash
npm run dev
```
El sitio estará disponible en `http://localhost:5173`

### Compilar para Producción
```bash
npm run build
```

### Vista Previa de Producción
```bash
npm run preview
```

## 📧 Configuración del Formulario de Contacto

Para que el formulario envíe emails a tu correo, sigue estos pasos:

1. **Registro en EmailJS:**
   - Ve a https://www.emailjs.com/
   - CFormulario de Contacto

El formulario utiliza **FormSubmit.co**, un servicio gratuito que no requiere configuración:

### ¿Cómo funciona?

1. **Primera vez**: Cuando alguien envíe el primer mensaje, FormSubmit enviará un email de confirmación a `yrvin21pachas2004@gmail.com`
2. **Activación**: Haz clic en el enlace de confirmación en ese email
3. **Listo**: A partir de ese momento, todos los mensajes del formulario llegarán a tu correo

### Características:

- ✅ Sin registro necesario
- ✅ Sin límite de mensajes
- ✅ Formato de tabla legible
- ✅ Sin captcha (configurado)
- ✅ Funciona inmediatamente después de la confirmación

### Cambiar el email de destino:

Si quieres cambiar el email donde llegan los mensajes, edita el archivo `src/components/Contact.jsx` en la línea 29:

```javascript
const response = await fetch('https://formsubmit.co/TU_NUEVO_EMAIL@ejemplo.com', {
```
│   ├── components/
│   │   ├── Header.jsx       # Navegación
│   │   ├── Hero.jsx         # Sección hero
│   │   ├── Services.jsx     # Servicios
│   │   ├── About.jsx        # Sobre nosotros
│   │   ├── Portfolio.jsx    # Portafolio
│   │   ├── Contact.jsx      # Contacto
│   │   └── Footer.jsx       # Pie de página
│   ├── App.jsx              # Componente principal
│   ├── main.jsx             # Punto de entrada
│   └── index.css            # Estilos globales
├── index.html               # HTML base
├── package.json             # Dependencias
├── vite.config.js           # Configuración de Vite
├── tailwind.config.js       # Configuración de Tailwind
└── postcss.config.js        # Configuración de PostCSS
```

## 🎨 Personalización

### Colores
Los colores principales se pueden modificar en `tailwind.config.js`:
- `primary`: Azul principal
- `accent`: Morado/violeta

### Contenido
Modifica el contenido en los archivos de componentes:
- Servicios: `src/components/Services.jsx`
- Proyectos: `src/components/Portfolio.jsx`
- Información de contacto: `src/components/Contact.jsx` y `Footer.jsx`

## 📱 Secciones del Sitio

1. **Header** - Navegación fija con menú responsive
2. **Hero** - Presentación principal con CTAs
3. **Services** - Tres servicios principales con detalles
4. **About** - Información sobre la empresa
5. **Portfolio** - Galería de proyectos realizados
6. **Contact** - Formulario de contacto funcional
7. **Footer** - Enlaces y redes sociales

## 🌐 Despliegue

Puedes desplegar este sitio en:
- **Vercel** (Recomendado)
- **Netlify**
- **GitHub Pages**
- Cualquier servidor que soporte sitios estáticos

### Despliegue en Vercel:
1. Instala Vercel CLI: `npm i -g vercel`
2. Ejecuta: `vercel`
3. Sigue las instrucciones

## 📄 Licencia

Todos los derechos reservados © 2025 DEVQORA

## 📞 Contacto

- Email: yrvin21pachas2004@gmail.com
- Teléfono: +51 999 999 999
- Ubicación: Lima, Perú
