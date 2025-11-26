# 🚀 Inicio Rápido - Mesa de Servicios App

## ⚡ Instalación en 5 Minutos

### Paso 1: Requisitos Previos

Asegúrate de tener instalado:
```bash
Node.js (v14 o superior)
npm o yarn
```

Verifica tu instalación:
```bash
node --version
npm --version
```

### Paso 2: Descargar el Proyecto

Descarga y descomprime el archivo `MesaServiciosApp.tar.gz` o clona el repositorio.

### Paso 3: Instalar Dependencias

```bash
cd MesaServiciosApp
npm install
```

⏱️ Esto tomará aproximadamente 2-3 minutos.

### Paso 4: Iniciar la Aplicación

```bash
npm start
```

¡Eso es todo! La aplicación está corriendo. 🎉

### Paso 5: Abrir en tu Dispositivo

#### Opción A: Dispositivo Físico

1. Instala **Expo Go** desde:
   - [App Store (iOS)](https://apps.apple.com/app/expo-go/id982107779)
   - [Play Store (Android)](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Escanea el código QR que aparece en la terminal

#### Opción B: Emulador

**Android:**
```bash
# Presiona 'a' en la terminal
npm start
# Luego presiona 'a'
```

**iOS (solo Mac):**
```bash
# Presiona 'i' en la terminal
npm start
# Luego presiona 'i'
```

#### Opción C: Navegador Web

```bash
# Presiona 'w' en la terminal
npm start
# Luego presiona 'w'
```

## 🎯 Primer Uso

### Acceso Rápido Demo

La aplicación incluye 3 botones de acceso rápido en la pantalla de login:

1. **Ingresar como Administrador**
   - Acceso completo a todos los módulos
   - Ideal para explorar todas las funcionalidades

2. **Ingresar como Técnico**
   - Gestión de tickets y resolución de incidencias
   - Vista enfocada en soporte técnico

3. **Ingresar como Usuario Final**
   - Creación y seguimiento de tickets
   - Vista simplificada para usuarios

**Simplemente haz clic en cualquiera de estos botones para entrar directamente.**

### Navegación Básica

Una vez dentro, encontrarás 4 pestañas en la parte inferior:

1. **Inicio** 🏠
   - Dashboard con resumen de actividad
   - Estadísticas rápidas

2. **Módulos** ⚙️
   - Acceso a todas las funcionalidades
   - 8 módulos principales

3. **Tickets** 🎫
   - Lista completa de tickets
   - Crear nuevos tickets

4. **Perfil** 👤
   - Configuración personal
   - Cerrar sesión

## 📱 Funcionalidades Principales

### Crear un Ticket

1. Ve a la pestaña **Tickets**
2. Toca el botón flotante azul **+**
3. Completa el formulario
4. Presiona **Crear Ticket**

### Ver Reportes

1. Ve a la pestaña **Módulos**
2. Toca **Reportes**
3. Explora las métricas y estadísticas

### Consultar Base de Conocimientos

1. Ve a la pestaña **Módulos**
2. Toca **Base de Conocimientos**
3. Busca o navega por categorías

## 🛠️ Scripts Disponibles

```bash
# Iniciar el proyecto
npm start

# Iniciar en Android
npm run android

# Iniciar en iOS
npm run ios

# Iniciar en Web
npm run web

# Limpiar caché
npm start --clear
```

## 🔧 Problemas Comunes

### El proyecto no inicia

```bash
# Limpia node_modules e instala de nuevo
rm -rf node_modules
npm install
npm start --clear
```

### Error de puerto ocupado

```bash
# Mata el proceso que usa el puerto 19000
# Mac/Linux:
lsof -ti:19000 | xargs kill -9

# Windows:
netstat -ano | findstr :19000
taskkill /PID <PID> /F
```

### No aparece el código QR

```bash
# Inicia con tunnel
npm start --tunnel
```

## 📚 Documentación Completa

Para información detallada, consulta:

- **README.md** - Documentación general y características
- **GUIA_USUARIO.md** - Guía de uso paso a paso
- **TECHNICAL_DOCS.md** - Documentación técnica

## 🎨 Personalización Rápida

### Cambiar Colores

Edita `src/constants/theme.js`:

```javascript
export const COLORS = {
  primary: '#2563EB',  // Tu color aquí
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  // ...
};
```

### Cambiar Logo

Reemplaza los archivos en:
```
assets/
  ├── icon.png
  ├── splash.png
  └── adaptive-icon.png
```

## 💡 Tips para Desarrollo

### Live Reload

Los cambios que hagas en el código se reflejarán automáticamente en la aplicación. No necesitas reiniciar.

### Debug

1. Abre el menú de desarrollo:
   - iOS: Cmd + D
   - Android: Cmd + M (Mac) o Ctrl + M (Windows/Linux)

2. Selecciona "Debug Remote JS"

### Ver Console Logs

Los logs aparecerán en la terminal donde ejecutaste `npm start`.

## 🚀 Siguiente Paso: Producción

Cuando estés listo para publicar:

1. **Configurar app.json**
   - Nombre de la app
   - Bundle identifier
   - Iconos y splash screen

2. **Build para producción**

```bash
# Android (APK)
expo build:android -t apk

# iOS (IPA) - requiere Mac
expo build:ios
```

3. **Publicar**
   - Google Play Store
   - Apple App Store

## 🆘 ¿Necesitas Ayuda?

- 📧 Email: soporte@mesaservicios.com
- 💬 Discord: [Únete a la comunidad](https://discord.gg/mesaservicios)
- 📖 Docs: [docs.mesaservicios.com](https://docs.mesaservicios.com)
- 🐛 Issues: [GitHub Issues](https://github.com/mesaservicios/app/issues)

## ✨ Características Destacadas

✅ **10 Módulos Completos** - Todo lo que necesitas para gestionar soporte
✅ **3 Roles de Usuario** - Administrador, Técnico, Usuario Final
✅ **Diseño Moderno** - UI/UX intuitiva y profesional
✅ **100% Funcional** - Listo para usar sin configuración adicional
✅ **Datos de Prueba** - Incluye datos mock para explorar
✅ **Responsive** - Funciona en móvil, tablet y web
✅ **Fácil de Personalizar** - Código limpio y bien documentado

## 🎯 Caso de Uso Ejemplo

### Flujo Completo de un Ticket

1. **Usuario crea ticket**
   ```
   Usuario Final → Crea ticket → "Impresora no funciona"
   ```

2. **Sistema asigna técnico**
   ```
   Sistema → Auto-asigna → Técnico disponible
   ```

3. **Técnico resuelve**
   ```
   Técnico → Ve ticket → Trabaja → Marca como resuelto
   ```

4. **Usuario evalúa**
   ```
   Usuario → Recibe notificación → Evalúa servicio → 5 estrellas
   ```

5. **Sistema genera reporte**
   ```
   Sistema → Actualiza métricas → SLA cumplido → Dashboard actualizado
   ```

## 🎓 Recursos de Aprendizaje

- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [React Native Paper](https://callstack.github.io/react-native-paper/)

## 📊 Estado del Proyecto

```
Completado: 100% ████████████████████████ 10/10 módulos

✅ Login y Autenticación
✅ Dashboard
✅ Gestión de Tickets
✅ Gestión de Incidencias
✅ Gestión de Técnicos
✅ Base de Conocimientos
✅ Reportes
✅ Retroalimentación
✅ SLA
✅ Configuración
```

## 🎉 ¡Felicidades!

Ya tienes la aplicación corriendo. Explora, personaliza y disfruta.

**¡Bienvenido a Mesa de Servicios App!** 🚀

---

**Versión**: 1.0.0
**Última actualización**: Enero 2024
**Licencia**: MIT
