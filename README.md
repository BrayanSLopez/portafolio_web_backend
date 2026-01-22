# Professional Backend Developer Portfolio

Un portafolio web moderno, profesional y completamente funcional construido con HTML5, CSS3 y JavaScript puro. Diseñado específicamente para desarrolladores backend junior que buscan impresionar a reclutadores y equipos técnicos.

## Características

- ✨ Diseño minimalista y moderno
- 📱 100% responsive (mobile, tablet, desktop)
- ⚡ Animaciones suaves y sutiles
- 🎯 Scroll suave entre secciones
- 📧 Formulario de contacto funcional
- 📄 Descarga de CV integrada
- 🔗 Enlaces a redes sociales
- 🚀 Listo para desplegar en Netlify
- 💯 Sin frameworks ni dependencias externas

## Estructura del Proyecto

```
portfolio/
├── index.html           # Archivo HTML principal
├── css/
│   └── styles.css       # Estilos CSS (responsive, oscuro/neutral)
├── js/
│   └── main.js          # Lógica JavaScript pura
├── assets/
│   └── cv.pdf           # CV descargable
└── package.json         # Configuración npm
```

## Secciones del Portafolio

### 1. **Navbar** (Barra de Navegación)
- Fija en la parte superior
- Enlaces de navegación con efecto hover
- Logo personalizable
- Totalmente responsive

### 2. **Hero** (Presentación)
- Sección de bienvenida impactante
- Nombre y rol profesional
- Descripción técnica
- Botón para descargar CV
- Enlaces a redes sociales (GitHub, LinkedIn, Email)
- Animación de entrada

### 3. **About** (Acerca de)
- Texto profesional y conciso
- Describe perfil como desarrollador backend
- Enfoque técnico y profesional

### 4. **Projects** (Proyectos)
- Grid de proyectos en cards
- Descripción de cada proyecto
- Tecnologías utilizadas (badges)
- Enlaces "View Code" y "Live Demo"
- Efectos hover interactivos

### 5. **Skills** (Habilidades)
- Categorías: Lenguajes, Frameworks, Bases de datos, Tools
- Diseño limpio y organizado
- Efectos hover informativos

### 6. **Contact** (Contacto)
- Formulario funcional con validación
- Campos: Nombre, Email, Mensaje
- Feedback visual (éxito/error)
- Validación de email

### 7. **Footer**
- Email de contacto
- Copyright
- Enlaces a redes sociales

## Personalización

### 1. Cambiar Nombre y Rol
Edita `index.html`:
```html
<h1 class="hero-title">Tu Nombre</h1>
<p class="hero-subtitle">Tu Rol Profesional</p>
```

### 2. Actualizar Proyectos
Reemplaza los ejemplos en la sección de proyectos con tus propios proyectos:
```html
<div class="project-card">
    <h3 class="project-title">Tu Proyecto</h3>
    <p class="project-description">Descripción de tu proyecto</p>
    <!-- más contenido -->
</div>
```

### 3. Modificar Habilidades
Edita la sección de Skills:
```html
<span class="skill-item">Tu Tecnología</span>
```

### 4. Cambiar CV
Reemplaza `assets/cv.pdf` con tu propio CV

### 5. Actualizar Enlaces de Redes
En `index.html`, actualiza las URLs:
```html
<a href="https://github.com/tuusuario" target="_blank">GitHub</a>
<a href="https://linkedin.com/in/tuusuario" target="_blank">LinkedIn</a>
```

### 6. Personalizar Colores
En `css/styles.css`, modifica las variables CSS:
```css
:root {
    --accent-primary: #00a8e8;      /* Color principal */
    --accent-secondary: #00d9ff;    /* Color secundario */
    --accent-success: #06d6a0;      /* Color de éxito */
}
```

## Funcionalidad JavaScript

### Scroll Suave
Navegación fluida entre secciones con comportamiento smooth scroll.

### Animaciones al Scroll
Elementos se animan cuando entran en vista usando Intersection Observer.

### Validación de Formulario
- Validación de campos obligatorios
- Validación de formato de email
- Mensajes de error/éxito claros

### Descarga de CV
Botón funcional para descargar el CV en PDF.

## Despliegue en Netlify

1. **Conectar repositorio GitHub**
   - Sube tu proyecto a GitHub

2. **Crear sitio en Netlify**
   - Ve a https://app.netlify.com
   - Conecta tu repositorio GitHub
   - Configura el deploy:
     - Build command: (dejar en blanco)
     - Publish directory: . (raíz del proyecto)

3. **Esperar despliegue**
   - Netlify compilará automáticamente
   - Tu sitio estará en línea en minutos

## Características Técnicas

### CSS
- Variables CSS para temas personalizables
- Grid y Flexbox responsive
- Transiciones suaves
- Media queries para todos los tamaños
- Diseño mobile-first

### JavaScript
- Código modular y comentado
- Sin dependencias externas
- Intersection Observer API
- Validación de formularios
- Event listeners optimizados

### Optimizaciones
- Código limpio y eficiente
- Carga rápida (sin frameworks)
- Totalmente responsive
- Accesible (ARIA labels, semantic HTML)

## Navegadores Soportados

- Chrome/Edge (últimas versiones)
- Firefox (últimas versiones)
- Safari (últimas versiones)
- Mobile browsers

## Licencia

MIT - Úsalo libremente

## Notas Finales

Este portafolio está diseñado para destacar tu experiencia como desarrollador backend. Personalízalo con tu información, tus proyectos reales y tus enlaces profesionales. Recuerda que los reclutadores valoran:

- Limpieza y profesionalismo en el código
- Proyectos reales bien documentados
- Habilidades técnicas claras
- Facilidad de contacto

¡Éxito en tu búsqueda de empleo!
