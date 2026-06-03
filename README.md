# 🎓 Informática Básica: Hardware y Software
## Plataforma Educativa Gamificada · EDU-151
**Universidad La Salle Bolivia · Carrera de Educación · Primer Semestre**

---

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Desplegado-brightgreen?style=for-the-badge&logo=github)](https://pages.github.com)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/es/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/es/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/es/docs/Web/JavaScript)

---

## 📋 Descripción del Proyecto

Esta plataforma educativa interactiva y gamificada fue desarrollada como recurso de aprendizaje para la asignatura de **Informática Básica (EDU-151)** de la **Carrera de Educación** en la **Universidad La Salle Bolivia**.

El proyecto es parte de un trabajo académico de **Maestría en Tecnopedagogía**, aplicando principios de gamificación educativa, diseño instruccional y tecnología educativa para transformar el aprendizaje de informática básica en una experiencia motivadora, interactiva y efectiva.

### 🎯 Unidad Temática 1: Clasificación de Partes y Componentes

La plataforma cubre los siguientes temas:
- **Hardware**: Componentes físicos de una computadora
- **Dispositivos de entrada y salida**
- **Almacenamiento**: SSD, HDD y memorias
- **Software de Sistema y de Aplicación**
- **Sistemas Operativos**: Comparativa Windows, Linux, macOS, Android, iOS
- **Ensamblado y Desarmado de PC**
- **Diagnóstico y Solución de Problemas**

---

## ✨ Características de la Plataforma

| Característica | Descripción |
|---|---|
| 🗺️ **Mapa de Aprendizaje** | 10 niveles desbloqueables secuencialmente con XP |
| 🔩 **Flip Cards de Hardware** | 10 componentes con efecto 3D interactivo |
| 💻 **Módulo Software** | 3 categorías con pestañas dinámicas |
| 🔧 **Simulador de PC** | Drag & Drop para ensamblar una PC virtual |
| 🖥️ **Comparador de SO** | Panel interactivo con ventajas/desventajas de 5 SO |
| 🔍 **Laboratorio** | 6 casos de soporte técnico para resolver |
| 🧠 **Quiz Gamificado** | 8 preguntas con temporizador y retroalimentación |
| 🎖️ **Sistema de Insignias** | 6 insignias desbloqueables por logros |
| 📊 **Panel de Estadísticas** | XP, nivel, tiempo de estudio y progreso |
| 🤖 **Tutor IA** | Contenedor preparado para chatbot externo |
| 🎓 **Certificado** | Generación y descarga de certificado en PNG (Canvas) |
| 🌙 **Modo Oscuro/Claro** | Tema alternado con preferencia guardada |
| 💾 **LocalStorage** | Todo el progreso se guarda automáticamente |
| 📱 **Responsive** | Adaptado para PC, tablet y celular |

---

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica, accesibilidad (ARIA), Canvas API
- **CSS3**: Variables CSS, Grid, Flexbox, animaciones, transformaciones 3D
- **JavaScript Vanilla (ES6+)**: Sin dependencias externas
  - LocalStorage API para persistencia
  - Drag & Drop API para el simulador
  - Canvas API para generación del certificado
  - IntersectionObserver para animaciones al scroll
  - classList, template literals, arrow functions

---

## 📁 Estructura de Carpetas

```
PROYECTO MOD3/
│
├── index.html              # Página principal (toda la app en una sola página)
│
├── css/
│   └── style.css           # Sistema de diseño completo (variables, componentes, animaciones)
│
├── js/
│   └── script.js           # Toda la lógica: gamificación, quiz, simulador, certificado
│
├── assets/
│   ├── images/             # Imágenes del proyecto (logos, capturas, etc.)
│   └── icons/              # Íconos SVG o PNG adicionales
│
└── README.md               # Este archivo de documentación
```

---

## 🚀 Despliegue en GitHub Pages

Sigue estos pasos para publicar el proyecto gratuitamente:

### Paso 1: Crear un repositorio en GitHub
1. Ve a [github.com](https://github.com) e inicia sesión
2. Haz clic en **"New repository"** (repositorio nuevo)
3. Nombre sugerido: `edu151-informatica-basica`
4. Marca la opción **"Public"** (público)
5. Haz clic en **"Create repository"**

### Paso 2: Subir los archivos del proyecto
**Opción A - Drag & Drop en GitHub:**
1. Entra al repositorio recién creado
2. Haz clic en **"uploading an existing file"**
3. Arrastra toda la carpeta del proyecto
4. En la parte inferior, escribe un mensaje como `"Primer commit: plataforma educativa EDU-151"`
5. Haz clic en **"Commit changes"**

**Opción B - Git por terminal:**
```bash
git init
git add .
git commit -m "Primer commit: plataforma educativa EDU-151"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/edu151-informatica-basica.git
git push -u origin main
```

### Paso 3: Activar GitHub Pages
1. En tu repositorio, ve a **Settings** (Configuración)
2. En el menú izquierdo, busca **Pages**
3. En **"Source"**, selecciona **"Deploy from a branch"**
4. En **"Branch"**, selecciona **`main`** y carpeta **`/ (root)`**
5. Haz clic en **"Save"**

### Paso 4: ¡Tu página está en línea!
Después de 1-2 minutos, tu plataforma estará disponible en:
```
https://TU_USUARIO.github.io/edu151-informatica-basica/
```

> **Nota**: Los cambios en GitHub Pages pueden tardar hasta 10 minutos en verse reflejados.

---

## 🤖 Cómo Integrar el Chatbot de IA

En el archivo `index.html`, busca la sección con el comentario `id="aiIframeContainer"`. Reemplaza el contenido del placeholder con tu chatbot preferido:

### Opción 1: Landbot
```html
<iframe src="https://landbot.pro/v3/TU_BOT_ID/index.html"
  width="100%" height="400px" style="border:none;border-radius:12px;"
  allow="microphone; camera">
</iframe>
```

### Opción 2: Dialogflow Messenger (Google)
```html
<!-- Instalar el paquete de Dialogflow -->
<script src="https://www.gstatic.com/dialogflow-console/fast/messenger/bootstrap.js?v=1"></script>
<df-messenger
  project-id="TU_PROJECT_ID"
  agent-id="TU_AGENT_ID"
  language-code="es">
</df-messenger>
```

### Opción 3: Chatbot con OpenAI API (propio)
```javascript
// En script.js, agregar función de llamada a la API
async function askAI(question) {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer TU_API_KEY'
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'Eres un tutor de Informática Básica para estudiantes de educación en Bolivia.' },
        { role: 'user', content: question }
      ]
    })
  });
  const data = await response.json();
  return data.choices[0].message.content;
}
```

### Opción 4: Tidio / Crisp (chat en vivo + bot)
```html
<!-- Tidio -->
<script src="//code.tidio.co/TU_CODIGO.js" async></script>

<!-- Crisp -->
<script>
  window.$crisp=[];window.CRISP_WEBSITE_ID="TU_ID";
  (function(){var d=document,s=d.createElement("script");
  s.src="https://client.crisp.chat/l.js";s.async=1;d.getElementsByTagName("head")[0].appendChild(s);}());
</script>
```

---

## 🎨 Personalización del Diseño

Para cambiar colores o estilos, edita las variables CSS al inicio de `css/style.css`:

```css
:root {
  --primary: #3b82f6;      /* Color principal (azul) */
  --accent: #22c55e;       /* Color de acento (verde) */
  --secondary: #8b5cf6;    /* Color secundario (violeta) */
  --warning: #f97316;      /* Color de advertencia (naranja) */
}
```

---

## 📖 Contexto Pedagógico

Este proyecto aplica los siguientes principios de la **Tecnopedagogía** y la **Gamificación Educativa**:

- **Aprendizaje Activo**: El estudiante aprende haciendo (simulador, quiz, laboratorio)
- **Retroalimentación Inmediata**: Cada acción tiene una respuesta inmediata del sistema
- **Progresión y Desafío**: Sistema de niveles que aumenta gradualmente la complejidad
- **Motivación Intrínseca**: Insignias, XP y certificados generan motivación interna
- **Accesibilidad**: Diseño responsivo y etiquetas ARIA para todos los estudiantes
- **Constructivismo Digital**: El conocimiento se construye activamente a través de la exploración

### Marcos Teóricos Aplicados:
- **Modelo ADDIE** para el diseño instruccional
- **Teoría de Flujo** (Csikszentmihalyi) para el equilibrio reto-habilidad
- **Gamificación de Werbach & Hunter** con mecánicas PBL (Points, Badges, Leaderboards)

---

## 👥 Información Académica

| Campo | Detalle |
|---|---|
| **Institución** | Universidad La Salle Bolivia |
| **Carrera** | Educación |
| **Asignatura** | Informática Básica |
| **Código** | EDU-151 |
| **Semestre** | Primer Semestre |
| **Unidad Temática** | 1 - Clasificación de Partes y Componentes |
| **Contexto** | Proyecto Académico - Maestría en Tecnopedagogía |
| **Año** | 2026 |

---

## 📄 Licencia

Este proyecto fue creado con fines educativos para la Universidad La Salle Bolivia. Su uso está autorizado para entornos de enseñanza-aprendizaje con atribución correspondiente.

---

*Desarrollado con ❤️ para transformar la educación tecnológica en Bolivia*
