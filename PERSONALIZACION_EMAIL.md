# 📧 Guía de Personalización del Email de Contacto

## 🎨 Opciones de Personalización

### 1. **Asunto del Email (_subject)**

Cambia el texto del asunto que aparecerá en tu bandeja de entrada:

```javascript
_subject: `🔔 Nuevo Lead DEVQORA - ${formData.service} | ${formData.name}`
```

**Ejemplos:**
```javascript
// Simple
_subject: `Nuevo contacto de ${formData.name}`

// Con emojis y detalles
_subject: `🚀 DEVQORA | ${formData.service} - ${formData.name}`

// Urgente
_subject: `⚡ URGENTE: Nuevo cliente potencial - ${formData.name}`

// Por servicio
_subject: `📱 ${formData.service} | Contacto: ${formData.name}`
```

---

### 2. **Formato del Email (_template)**

FormSubmit ofrece dos formatos:

**Opción A: Table (Tabla)** - Recomendado ✅
```javascript
_template: 'table'
```
- Muestra los datos en una tabla organizada
- Más profesional y fácil de leer

**Opción B: Box (Cajas)**
```javascript
_template: 'box'
```
- Muestra los datos en cajas individuales
- Más visual pero ocupa más espacio

---

### 3. **Campos Personalizados**

Agrega cualquier información adicional que quieras recibir:

```javascript
body: JSON.stringify({
  // Campos del formulario
  name: formData.name,
  email: formData.email,
  phone: formData.phone,
  service: formData.service,
  message: formData.message,
  
  // Campos personalizados
  'Fecha de contacto': new Date().toLocaleDateString('es-PE'),
  'Hora de contacto': new Date().toLocaleTimeString('es-PE'),
  'Origen': 'Sitio Web DEVQORA',
  'Prioridad': 'Alta',
  'Estado': 'Pendiente',
  'Campaña': 'Web Orgánico',
  
  // Configuración
  _subject: `Tu asunto personalizado`,
  _template: 'table'
})
```

---

### 4. **Configuraciones Avanzadas**

```javascript
// Página de agradecimiento (redirect)
_next: 'https://tu-sitio.com/gracias'

// Desactivar captcha
_captcha: 'false'

// CC (copia del email a otros correos)
_cc: 'otro@email.com,tercero@email.com'

// Auto-respuesta al usuario (requiere verificación)
_autoresponse: 'Gracias por contactarnos. Te responderemos pronto.'
```

---

## 🎯 Ejemplos Completos

### Ejemplo 1: Email Profesional con Prioridad

```javascript
body: JSON.stringify({
  'Nombre Cliente': formData.name,
  'Email Cliente': formData.email,
  'Teléfono': formData.phone || 'No proporcionado',
  'Servicio Solicitado': formData.service,
  'Mensaje': formData.message,
  'Fecha': new Date().toLocaleDateString('es-PE', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }),
  'Hora': new Date().toLocaleTimeString('es-PE'),
  'Prioridad': formData.service === 'testing-automatizado' ? '🔴 ALTA' : '🟡 MEDIA',
  'Canal': 'Sitio Web',
  
  _subject: `🚀 [${formData.service.toUpperCase()}] Nuevo Lead - ${formData.name}`,
  _template: 'table',
  _captcha: 'false'
})
```

### Ejemplo 2: Email Minimalista

```javascript
body: JSON.stringify({
  name: formData.name,
  email: formData.email,
  phone: formData.phone,
  service: formData.service,
  message: formData.message,
  
  _subject: `Contacto: ${formData.name}`,
  _template: 'box',
  _captcha: 'false'
})
```

### Ejemplo 3: Email con Categorización Automática

```javascript
// Función para determinar prioridad
const getPriority = (service) => {
  const priorities = {
    'sistema-informatico': '🔴 ALTA',
    'testing-automatizado': '🟡 MEDIA',
    'landing-page': '🟢 NORMAL',
    'otro': '⚪ EVALUAR'
  }
  return priorities[service] || '⚪ EVALUAR'
}

body: JSON.stringify({
  'Cliente': formData.name,
  'Email': formData.email,
  'Teléfono': formData.phone || 'N/A',
  'Servicio': formData.service,
  'Prioridad': getPriority(formData.service),
  'Mensaje': formData.message,
  'Timestamp': new Date().toISOString(),
  
  _subject: `${getPriority(formData.service)} | ${formData.service} - ${formData.name}`,
  _template: 'table',
  _captcha: 'false'
})
```

---

## 🔧 Cómo Aplicar los Cambios

1. Abre el archivo: `src/components/Contact.jsx`
2. Busca la función `handleSubmit`
3. Modifica el objeto `JSON.stringify({...})` con tu configuración preferida
4. Guarda el archivo
5. La página se recargará automáticamente (si tienes `npm run dev` corriendo)

---

## 💡 Tips y Mejores Prácticas

### ✅ **Recomendaciones:**

1. **Usa emojis en el asunto** para identificar rápidamente los emails importantes:
   - 🔴 = Urgente
   - 🟡 = Media prioridad
   - 🟢 = Normal
   - 💼 = Negocios
   - 🎯 = Lead calificado

2. **Incluye fecha y hora** para llevar un registro temporal

3. **Categoriza por servicio** en el asunto para filtrar fácilmente

4. **Agrega un identificador único** si esperas muchos contactos:
   ```javascript
   'ID Contacto': `DEVQ-${Date.now()}`
   ```

### ❌ **Evita:**

1. Asuntos muy largos (máximo 60 caracteres)
2. Demasiados campos personalizados (se vuelve confuso)
3. Información sensible en campos adicionales

---

## 📱 Integración con CRM

Si usas un CRM, puedes estructurar los campos para que sea fácil importarlos:

```javascript
body: JSON.stringify({
  // Formato compatible con CRMs
  'Lead_Name': formData.name,
  'Lead_Email': formData.email,
  'Lead_Phone': formData.phone,
  'Lead_Source': 'Website',
  'Lead_Service': formData.service,
  'Lead_Message': formData.message,
  'Lead_Date': new Date().toISOString(),
  'Lead_Status': 'New',
  
  _subject: `[CRM] Nuevo Lead - ${formData.name}`,
  _template: 'table'
})
```

---

## 🆘 Solución de Problemas

**P: No me llegan los emails**
- R: Verifica que hayas confirmado el primer email de FormSubmit
- R: Revisa tu carpeta de spam

**P: Los campos personalizados no aparecen**
- R: Asegúrate de que están dentro del objeto `JSON.stringify({})`
- R: Verifica que no tengan caracteres especiales en las claves

**P: El asunto no se personaliza**
- R: El campo debe llamarse `_subject` (con guión bajo)

---

## 📞 Contacto

Si necesitas más ayuda, consulta la documentación oficial de FormSubmit:
https://formsubmit.co/

---

**Última actualización:** 22 de diciembre de 2025
