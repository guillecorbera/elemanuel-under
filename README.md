# Under Construction - Empresa de Reformas

Una página web moderna y atractiva de "En Construcción" diseñada específicamente para empresas de reformas y construcción. Desarrollada con React y CSS moderno, cuenta con animaciones, diseño responsive y elementos temáticos relacionados con la construcción.

## 🚀 Características

- **Diseño Modern**: Interfaz atractiva con gradientes y efectos visuales
- **Totalmente Responsive**: Se adapta a todos los dispositivos (móvil, tablet, desktop)
- **Animaciones Suaves**: Elementos animados que mejoran la experiencia del usuario
- **Temática de Construcción**: Iconos y elementos relacionados con reformas
- **Información de Contacto**: Sección dedicada para datos de contacto
- **Newsletter**: Formulario de suscripción para mantener informados a los clientes
- **Servicios Preview**: Muestra de servicios ofrecidos por la empresa
- **Fecha y Hora en Tiempo Real**: Reloj dinámico que se actualiza automáticamente

## 🛠️ Tecnologías Utilizadas

- React 18.2.0
- CSS3 con Flexbox y Grid
- Animaciones CSS personalizadas
- Design System con variables CSS

## 📦 Instalación

1. **Clonar o descargar el proyecto**
   ```bash
   # Si tienes git instalado
   git clone [URL_DEL_REPOSITORIO]
   
   # O simplemente descomprime el archivo ZIP
   ```

2. **Navegar al directorio del proyecto**
   ```bash
   cd elemanuel-under
   ```

3. **Instalar las dependencias**
   ```bash
   npm install
   ```

4. **Iniciar el servidor de desarrollo**
   ```bash
   npm start
   ```

5. **Abrir en el navegador**
   La aplicación se abrirá automáticamente en `http://localhost:3000`

## 📱 Comandos Disponibles

- `npm start` - Inicia el servidor de desarrollo
- `npm run build` - Crea la versión optimizada para producción
- `npm test` - Ejecuta las pruebas (si las hay)
- `npm run eject` - Expone las configuraciones de Create React App

## 🎨 Personalización

### Cambiar Información de la Empresa

Edita el archivo `src/components/UnderConstruction.js` y modifica:

```javascript
// Nombre de la empresa
<h1 className="company-name">TU EMPRESA DE REFORMAS</h1>

// Información de contacto
<div className="contact-item">
  <span className="contact-icon">📞</span>
  <span>+34 XXX XXX XXX</span>
</div>
<div className="contact-item">
  <span className="contact-icon">✉️</span>
  <span>info@tuempresa.com</span>
</div>
<div className="contact-item">
  <span className="contact-icon">📍</span>
  <span>Tu Ciudad, España</span>
</div>
```

### Personalizar Colores

En `src/components/UnderConstruction.css`, puedes modificar los gradientes y colores:

```css
/* Cambiar el fondo principal */
.under-construction {
  background: linear-gradient(135deg, #TU_COLOR 0%, #TU_COLOR_2 100%);
}

/* Cambiar color de acento */
.services-preview h3,
.contact-info h3,
.newsletter h3 {
  color: #TU_COLOR_ACENTO;
}
```

### Añadir/Modificar Servicios

En el componente `UnderConstruction.js`, encuentra la sección `services-grid` y modifica o añade servicios:

```javascript
<div className="service-item">
  <span className="service-icon">🏠</span>
  <span>Tu Servicio</span>
</div>
```

## 🌐 Despliegue en Producción

### Para Netlify, Vercel o GitHub Pages:

1. **Construir la aplicación**
   ```bash
   npm run build
   ```

2. **Subir la carpeta `build`** al servicio de hosting de tu elección

### Para un servidor propio:

1. Ejecuta `npm run build`
2. Copia el contenido de la carpeta `build` a tu servidor web
3. Configura tu servidor para servir `index.html` para todas las rutas

## 📁 Estructura del Proyecto

```
elemanuel-under/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── UnderConstruction.js
│   │   └── UnderConstruction.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🎯 Características Técnicas

- **Performance**: Optimizado para carga rápida
- **SEO Ready**: Meta tags configurados para mejor posicionamiento
- **Accesibilidad**: Diseño accesible con contrastes apropiados
- **Cross-browser**: Compatible con todos los navegadores modernos

## 📞 Soporte

Si necesitas ayuda con la personalización o tienes alguna pregunta sobre el proyecto, no dudes en crear un issue o contactar al desarrollador.

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Puedes usar, modificar y distribuir libremente.

---

**¡Tu nueva página web estará lista para impresionar a tus clientes! 🚀**