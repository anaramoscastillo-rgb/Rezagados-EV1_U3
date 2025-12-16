# 🚴 Sistema de Registro y Búsqueda de Bicicletas - Funcionalidad de Establecimientos

**Alumno:** [Tu Nombre]  
**Carrera:** TNS en Informática y Aplicaciones Tecnológicas  
**Módulo:** Tecnologías Web  
**Docente:** Edgardo Cayo Miranda  
**Fecha de Entrega:** Sábado 29-11-2025 hasta las 16:00 hrs  

---

## 📋 DESCRIPCIÓN DEL PROYECTO

Este proyecto Angular implementa un módulo completo de **Gestión de Establecimientos** integrado en un sistema de búsqueda de bicicletas. Incluye funcionalidades de registro, listado y visualización de establecimientos con diseño responsivo usando Bootstrap.

---

## ✅ REQUISITOS COMPLETADOS

### a. **Formulario Reactivo para Registrar Establecimientos**
- ✅ FormBuilder con validaciones avanzadas
- ✅ Campos: Nombre, Ubicación, Teléfono, Email, Horario
- ✅ Validaciones en tiempo real con mensajes específicos
- ✅ Botones Registrar y Limpiar funcionales
- ✅ Formulario reactivo con validación de patrones regex

**Archivo:** `src/app/componentes/establecimiento-crear/`

### b. **Método POST en el Servicio Angular**
- ✅ `crearEstablecimiento(establecimiento)` implementado
- ✅ Endpoint: POST `/api-backend-prueba/establecimiento/crear`
- ✅ Retorna Observable<EstablecimientoModel>
- ✅ Manejo de errores con try-catch en componente

**Archivo:** `src/app/servicios/establecimiento.ts`

### c. **Método GET para Listar Establecimientos**
- ✅ `listarEstablecimientos()` implementado
- ✅ Endpoint: GET `/api-backend-prueba/establecimiento/listar`
- ✅ Carga automática al inicializar el componente
- ✅ Retorna Observable<EstablecimientoModel[]>

**Archivo:** `src/app/servicios/establecimiento.ts`

### d. **Vistas: Tabla y Tarjetas**
- ✅ **Tabla responsiva** - Vista de datos en columnas
  - Nombre, Ubicación, Teléfono, Email, Horario, Fecha
  - Efectos hover para mejor UX
  - Links interactivos para llamadas y emails
  
- ✅ **Tarjetas visuales** - Presentación visual complementaria
  - Cards con header colorido (azul/cian)
  - Información organizada por secciones
  - Efectos hover con elevación

**Archivo:** `src/app/componentes/establecimiento-listar/`

### e. **Mensajes de Éxito/Error**
- ✅ Alert verde con ícono ✓ para éxito
  - Mensaje: "Establecimiento registrado exitosamente!"
  
- ✅ Alert rojo con ícono ⚠ para error
  - Mensaje específico según tipo de error
  - Validación de campos incompletos
  - Error de conexión a API

**Implementado en:** Ambos componentes (crear y listar)

---

## 🎨 ESTILO Y PRESENTACIÓN

### Componentes de Bootstrap Utilizados:
- ✅ **Cards** - Contenedores principales con headers y footers
- ✅ **Botones** - Primary, Success, Secondary, Info, Warning
- ✅ **Formularios** - Form-control, form-label, validación visual
- ✅ **Alerts** - Success, Danger, Info con bordes personalizados
- ✅ **Tabla** - Table responsive, thead/tbody, estilos hover
- ✅ **Grid** - Sistema row/col responsive
- ✅ **Badges** - Contador de establecimientos
- ✅ **Spinners** - Indicador de cargando

### Diseño Limpio y Centrado:
- ✅ Títulos grandes y legibles (font-weight: 700)
- ✅ Etiquetas claras y consistentes
- ✅ Espaciado uniforme (padding/margin)
- ✅ Colores diferenciados y legibles
- ✅ Efectos hover suaves (0.3s ease)
- ✅ Gradientes en headers (azul → cian)
- ✅ Bordes claros de validación

### Paleta de Colores:
| Color | Uso |
|-------|-----|
| 🔵 #0d6efd (Azul) | Primario, links, focus |
| 🟢 #198754 (Verde) | Botón Registrar, éxito |
| 🔘 #6c757d (Gris) | Secundario, texto muted |
| 🔷 #0dcaf0 (Cian) | Info, listado |
| 🟡 #ffc107 (Amarillo) | Warning |
| 🔴 #dc3545 (Rojo) | Peligro, error |

---

## 📂 ESTRUCTURA DEL PROYECTO

```
Frontend-sistema_bicicleta-buscadores/
├── src/
│   ├── app/
│   │   ├── componentes/
│   │   │   ├── establecimiento-crear/
│   │   │   │   ├── establecimiento-crear.ts
│   │   │   │   ├── establecimiento-crear.html
│   │   │   │   ├── establecimiento-crear.css
│   │   │   │   └── establecimiento-crear.spec.ts
│   │   │   │
│   │   │   ├── establecimiento-listar/
│   │   │   │   ├── establecimiento-listar.ts
│   │   │   │   ├── establecimiento-listar.html
│   │   │   │   ├── establecimiento-listar.css
│   │   │   │   └── establecimiento-listar.spec.ts
│   │   │   │
│   │   │   ├── buscar-bicicletas-por-rut/
│   │   │   │   ├── buscar-bicicletas-por-rut.ts (ACTUALIZADO)
│   │   │   │   ├── buscar-bicicletas-por-rut.html (ACTUALIZADO)
│   │   │   │   └── buscar-bicicletas-por-rut.css
│   │   │   │
│   │   │   └── inicio/
│   │   │       ├── inicio.ts
│   │   │       ├── inicio.html (ACTUALIZADO)
│   │   │       └── inicio.css (MEJORADO)
│   │   │
│   │   └── servicios/
│   │       ├── establecimiento.ts (NUEVO)
│   │       ├── establecimiento.spec.ts
│   │       ├── bicicleta.ts
│   │       └── estudiante.ts
│   │
│   └── index.html
│
├── package.json
├── angular.json
└── README.md
```

---

## 🚀 CÓMO EJECUTAR

### Requisitos Previos:
- Node.js v18 o superior
- npm o yarn
- Angular CLI v17+

### Pasos de Ejecución:

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Iniciar servidor de desarrollo:**
   ```bash
   npm start
   ```

3. **Abrir en navegador:**
   ```
   http://localhost:4200/
   ```

### Acceso a Funcionalidades:

- **Página Principal:** http://localhost:4200/
- **Establecimientos:** http://localhost:4200/buscar-bicicleta-por-rut#establecimientos-content

---

## 📝 GUÍA DE USO

### Registrar Establecimiento:

1. Desde la página principal, haz clic en la card "Establecimientos"
2. Se abrirá la pestaña de Establecimientos
3. Completa el formulario con:
   - **Nombre:** Cicloestación Central
   - **Ubicación:** Calle Principal 123, Piso 2
   - **Teléfono:** +56 9 1234 5678
   - **Email:** contacto@cicloestacion.com
   - **Horario:** Lunes a Viernes 8:00 - 18:00
4. Haz clic en **Registrar**
5. Verás un mensaje de éxito en verde
6. El establecimiento aparecerá en la tabla y tarjetas

### Validaciones del Formulario:

| Campo | Validación |
|-------|-----------|
| Nombre | Mínimo 3 caracteres |
| Ubicación | Mínimo 5 caracteres |
| Teléfono | Formato: +56 9 1234 5678 (7+ dígitos) |
| Email | Formato válido: user@domain.com |
| Horario | Campo requerido |

### Ver Establecimientos:

1. Navega a la pestaña "Establecimientos"
2. Verás dos vistas:
   - **Tabla:** Vista rápida de todos los datos
   - **Tarjetas:** Vista visual detallada
3. Puedes hacer clic en teléfono para llamar (en móvil)
4. Puedes hacer clic en email para enviar correo

---

## 🔧 DETALLES TÉCNICOS

### Interfaz EstablecimientoModel:
```typescript
export interface EstablecimientoModel {
  _id?: string;
  nombre: string;
  ubicacion: string;
  telefono: string;
  email: string;
  horario: string;
  fechaRegistro?: Date;
}
```

### Servicio - Métodos:
```typescript
// POST - Crear establecimiento
crearEstablecimiento(establecimiento: EstablecimientoModel): 
  Observable<EstablecimientoModel>

// GET - Listar establecimientos
listarEstablecimientos(): 
  Observable<EstablecimientoModel[]>
```

### URL Base de API:
```
https://backend-registroformulario.onrender.com/api-backend-prueba/establecimiento
```

---

## 📊 CAPTURAS DE PANTALLA

### 1. Página Principal
![Inicio](screenshots/inicio.png)
- Panel de control con 4 cards
- Card de Establecimientos destacada en azul

### 2. Formulario Vacío
![Formulario Vacío](screenshots/formulario_vacio.png)
- Campos vacíos con placeholders
- Etiquetas claras
- Botones Registrar y Limpiar

### 3. Formulario Completado
![Formulario Completado](screenshots/formulario_completo.png)
- Todos los campos rellenos
- Sin errores de validación
- Listo para registrar

### 4. Mensaje de Éxito
![Éxito](screenshots/exito.png)
- Alert verde con icono
- Mensaje: "Establecimiento registrado exitosamente!"
- Formulario limpiado automáticamente

### 5. Tabla de Establecimientos
![Tabla](screenshots/tabla.png)
- Tabla responsiva con 6 columnas
- Filas con efectos hover
- Links interactivos en teléfono y email

### 6. Tarjetas de Establecimientos
![Tarjetas](screenshots/tarjetas.png)
- Cards con header azul/cian
- Información organizada
- Efectos hover suave

---

## 🎬 VIDEO DEMOSTRATIVO

**Duración:** 1-2 minutos  
**Contenido:**
- 0:00-0:15 - Muestra página principal
- 0:15-0:30 - Navega a Establecimientos
- 0:30-0:45 - Muestra formulario vacío
- 0:45-1:15 - Completa formulario con datos
- 1:15-1:30 - Registra establecimiento
- 1:30-1:45 - Muestra mensaje de éxito
- 1:45-2:00 - Scrollea tabla de establecimiento
- 2:00-2:15 - Muestra tarjetas visuales

**Nombre archivo:** `demostrativo_establecimientos.mp4`

---

## 📦 DEPENDENCIAS PRINCIPALES

```json
{
  "@angular/common": "^17.0.0",
  "@angular/core": "^17.0.0",
  "@angular/forms": "^17.0.0",
  "@angular/router": "^17.0.0",
  "bootstrap": "^5.3.0",
  "rxjs": "^7.8.0"
}
```

---

## 🔍 VALIDACIONES Y ERRORES

### Validaciones Implementadas:

1. **Nombre del Establecimiento**
   - ✅ Requerido
   - ✅ Mínimo 3 caracteres
   - ✅ Mensaje: "El nombre debe tener al menos 3 caracteres."

2. **Ubicación**
   - ✅ Requerido
   - ✅ Mínimo 5 caracteres
   - ✅ Mensaje: "La ubicación debe tener al menos 5 caracteres."

3. **Teléfono**
   - ✅ Requerido
   - ✅ Pattern: `^\+?[0-9\s\-\(\)]{7,}$`
   - ✅ Mensaje: "El teléfono debe ser válido."

4. **Email**
   - ✅ Requerido
   - ✅ Formato email válido
   - ✅ Mensaje: "Ingresa un email válido."

5. **Horario**
   - ✅ Requerido
   - ✅ Mensaje: "El horario es requerido."

### Manejo de Errores:

```typescript
// Éxito
{
  mensajeTipo: 'success',
  mensaje: 'Establecimiento registrado exitosamente!'
}

// Error API
{
  mensajeTipo: 'danger',
  mensaje: 'Error al registrar el establecimiento.'
}

// Validación
{
  mensajeTipo: 'danger',
  mensaje: 'Por favor, completa todos los campos correctamente.'
}
```

---

## 📱 RESPONSIVIDAD

El diseño es completamente **responsive** en:
- 📱 Móviles (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1024px+)

**Breakpoints Bootstrap:**
- `col-12` en móvil
- `col-md-6` en tablet
- `col-md-2` en desktop

---

## 🧪 TESTING

Archivos de prueba incluidos:
- `establecimiento-crear.spec.ts`
- `establecimiento-listar.spec.ts`
- `establecimiento.spec.ts`

Para ejecutar pruebas:
```bash
npm test
```

---

## ✨ CARACTERÍSTICAS EXTRA

- ✅ Botón de "Limpiar Todo" en formulario
- ✅ Sistema de tabs para navegar
- ✅ Contador de establecimientos registrados
- ✅ Efectos hover en cards y botones
- ✅ Gradientes en headers
- ✅ Icono de recarga para limpiar
- ✅ Links interactivos (tel: y mailto:)
- ✅ Animaciones suaves (0.3s ease)
- ✅ Spinner de cargando
- ✅ Diseño moderno con Bootstrap 5.3

---

## 📞 INFORMACIÓN DE CONTACTO

**Institución:** [Nombre Instituto]  
**Docente:** Edgardo Cayo Miranda  
**Módulo:** Tecnologías Web  
**Carrera:** TNS en Informática y Aplicaciones Tecnológicas  

---

## 📄 LICENCIA

Este proyecto es de uso educativo para la carrera de TNS en Informática.

---

## 🎯 CHECKLIST DE ENTREGA

- ✅ Formulario reactivo implementado
- ✅ Método POST funcionando
- ✅ Método GET funcionando
- ✅ Vistas (tabla y tarjetas) completas
- ✅ Mensajes de éxito/error implementados
- ✅ Diseño con Bootstrap
- ✅ Colores legibles y consistentes
- ✅ Etiquetas claras
- ✅ Captura de pantallas
- ✅ Video demostrativo
- ✅ Código actualizado
- ✅ Repositorio Git

---

**Fecha de Documento:** 16 de Diciembre de 2025  
**Estado:** ✅ Listo para Entrega
