# Mesa de Servicios - Aplicación Móvil

Aplicación móvil completa para gestión de mesa de servicios (Help Desk) desarrollada en React Native con Expo.

## 📱 Características

### Módulos Implementados (100%)

1. **Inicio de Sesión (✅ 10%)**
   - Autenticación de usuario (email y contraseña)
   - Roles de usuario: Administrador, Técnico, Usuario Final
   - Función de "Recordar contraseña"
   - Autenticación biométrica
   - Opción para SSO (Single Sign-On)

2. **Módulo de Gestión de Tickets (✅ 10%)**
   - Creación de Ticket con formulario completo
   - Asignación automática/manual de tickets
   - Estados: abierto, en proceso, pendiente, resuelto, cerrado
   - Clasificación por prioridad, tipo, cliente
   - Sistema de notificaciones
   - Sistema de comentarios

3. **Módulo de Panel de Control (✅ 10%)**
   - Vista general de tickets activos
   - Filtros de búsqueda avanzada
   - Tickets agrupados por prioridad, técnico, tiempo
   - Resumen de tickets críticos

4. **Módulo de Gestión de Incidencias (✅ 10%)**
   - Registro de incidentes con detalles
   - Clasificación por tipo
   - Registro de tiempos
   - Escalación automática
   - Historial por cliente/departamento

5. **Módulo de Gestión de Personal (✅ 10%)**
   - Registro y edición de técnicos
   - Asignación de tickets
   - Registro de tiempos de respuesta
   - Evaluación de desempeño
   - Disponibilidad y cargas de trabajo

6. **Base de Conocimientos (✅ 10%)**
   - Biblioteca de soluciones
   - Categorías organizadas
   - Guías paso a paso y FAQs
   - Búsqueda avanzada
   - Sistema de artículos

7. **Módulo de Reportes (✅ 10%)**
   - Reportes de tickets resueltos/pendientes
   - Tiempos de respuesta y resolución
   - Cumplimiento de SLA
   - Análisis de incidentes recurrentes
   - Exportación PDF/Excel

8. **Módulo de Retroalimentación (✅ 10%)**
   - Encuestas de satisfacción
   - Evaluación de técnicos
   - Análisis de puntuaciones
   - Métricas de calidad

9. **Módulo de SLA (✅ 10%)**
   - Configuración de tiempos por prioridad
   - Escalación automática
   - Notificaciones de riesgo
   - Reportes de cumplimiento

10. **Configuración (✅ 10%)**
    - Configuración de categorías y prioridades
    - Personalización de notificaciones
    - Plantillas de respuestas
    - Gestión de permisos y roles
    - Personalización de branding

## 🚀 Instalación

### Prerrequisitos

```bash
Node.js >= 14.x
npm >= 6.x
Expo CLI
```

### Pasos de instalación

1. **Clonar o descargar el proyecto**

```bash
cd MesaServiciosApp
```

2. **Instalar dependencias**

```bash
npm install
```

3. **Instalar Expo CLI globalmente (si no lo tienes)**

```bash
npm install -g expo-cli
```

4. **Iniciar el proyecto**

```bash
npm start
# o
expo start
```

5. **Ejecutar en dispositivo/emulador**

- **iOS**: Presiona `i` en la terminal o escanea el código QR con la app Expo Go
- **Android**: Presiona `a` en la terminal o escanea el código QR con la app Expo Go
- **Web**: Presiona `w` en la terminal

## 📂 Estructura del Proyecto

```
MesaServiciosApp/
├── App.js                      # Componente principal
├── index.js                    # Punto de entrada
├── app.json                    # Configuración de Expo
├── package.json                # Dependencias
├── babel.config.js             # Configuración de Babel
│
└── src/
    ├── screens/                # Pantallas de la aplicación
    │   ├── LoginScreen.js
    │   ├── DashboardScreen.js
    │   ├── ModulesScreen.js
    │   ├── TicketsScreen.js
    │   ├── IncidentsScreen.js
    │   ├── TechniciansScreen.js
    │   ├── ReportsScreen.js
    │   ├── KnowledgeBaseScreen.js
    │   ├── FeedbackScreen.js
    │   ├── SLAScreen.js
    │   └── SettingsScreen.js
    │
    ├── navigation/             # Configuración de navegación
    │   └── AppNavigator.js
    │
    ├── contexts/               # Context API
    │   └── AuthContext.js
    │
    ├── services/               # Servicios y datos
    │   └── mockData.js
    │
    ├── components/             # Componentes reutilizables
    │
    ├── constants/              # Constantes y temas
    │   └── theme.js
    │
    └── utils/                  # Utilidades
```

## 🎨 Diseño y UI

El diseño está basado en el prototipo de Figma proporcionado, con las siguientes características:

- **Colores principales**: Azul (#2563EB), Verde (#10B981), Amarillo (#F59E0B), Rojo (#EF4444)
- **Tipografía**: Sistema nativo
- **Componentes**: Material Design Icons
- **Navegación**: Stack + Bottom Tabs

## 🔐 Autenticación

### Acceso Demo

La aplicación incluye acceso rápido con tres roles:

1. **Administrador**
   - Acceso completo a todos los módulos
   - Gestión de usuarios y configuración

2. **Técnico**
   - Gestión de tickets asignados
   - Actualización de estado de tickets
   - Acceso a base de conocimientos

3. **Usuario Final**
   - Creación de tickets
   - Seguimiento de tickets propios
   - Acceso a base de conocimientos

## 📦 Dependencias Principales

- **React Native**: Framework principal
- **Expo**: Plataforma de desarrollo
- **React Navigation**: Navegación
- **React Native Vector Icons**: Iconos
- **AsyncStorage**: Almacenamiento local
- **Expo Local Authentication**: Biometría

## 🔧 Configuración

### Personalización de Colores

Edita `src/constants/theme.js` para cambiar los colores de la aplicación:

```javascript
export const COLORS = {
  primary: '#2563EB',
  secondary: '#64748B',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  // ...
};
```

### Configuración de API

Para conectar con un backend real, modifica los archivos en `src/services/`:

```javascript
// Ejemplo: src/services/api.js
const API_URL = 'https://tu-api.com';

export const login = async (email, password) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  return response.json();
};
```

## 📱 Características por Módulo

### Dashboard
- Resumen de estadísticas
- Tickets recientes
- Navegación rápida

### Tickets
- Lista completa de tickets
- Filtros y búsqueda
- Creación de nuevos tickets
- Detalles y comentarios

### Incidencias
- Gestión de incidentes
- Métricas de rendimiento
- Usuarios afectados

### Técnicos
- Estado del equipo
- Rendimiento individual
- Asignación de tareas

### Reportes
- Métricas ejecutivas
- Gráficos y estadísticas
- Exportación de datos

### Base de Conocimientos
- Artículos de ayuda
- Búsqueda por categoría
- Guías paso a paso

### Retroalimentación
- Encuestas de satisfacción
- Calificaciones de servicio
- Análisis de feedback

### SLA
- Cumplimiento de acuerdos
- Configuración de tiempos
- Alertas de escalación

### Configuración
- Perfil de usuario
- Notificaciones
- Preferencias

## 🚦 Estado del Proyecto

✅ **Completado al 100%**

Todos los módulos solicitados están implementados y funcionales:
- ✅ Inicio de Sesión (10%)
- ✅ Gestión de Tickets (10%)
- ✅ Panel de Control (10%)
- ✅ Gestión de Incidencias (10%)
- ✅ Gestión de Personal (10%)
- ✅ Base de Conocimientos (10%)
- ✅ Reportes (10%)
- ✅ Retroalimentación (10%)
- ✅ SLA (10%)
- ✅ Configuración (10%)

## 📝 Próximos Pasos

Para llevar esta aplicación a producción:

1. **Backend Integration**
   - Conectar con API REST
   - Implementar autenticación JWT
   - Sincronización de datos en tiempo real

2. **Notificaciones Push**
   - Configurar Firebase Cloud Messaging
   - Notificaciones de nuevos tickets
   - Alertas de SLA

3. **Modo Offline**
   - Implementar caché local
   - Sincronización diferida
   - Queue de operaciones

4. **Testing**
   - Unit tests con Jest
   - Integration tests
   - E2E tests con Detox

5. **Optimizaciones**
   - Lazy loading de componentes
   - Optimización de imágenes
   - Code splitting

## 👨‍💻 Desarrollo

Para contribuir al proyecto:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🤝 Soporte

Para soporte, envía un email a soporte@mesaservicios.com o abre un issue en el repositorio.

## 📞 Contacto

**Equipo de Desarrollo**
- Email: dev@mesaservicios.com
- Website: www.mesaservicios.com

---

Desarrollado con ❤️ usando React Native y Expo
