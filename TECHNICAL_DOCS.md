# Documentación Técnica - Mesa de Servicios App

## 🏗️ Arquitectura

### Stack Tecnológico

- **Frontend Framework**: React Native 0.73.0
- **UI Framework**: React Native Paper 5.11.3
- **Navigation**: React Navigation 6.x
- **State Management**: Context API + React Hooks
- **Storage**: AsyncStorage
- **Icons**: React Native Vector Icons (Material Community Icons)
- **Charts**: React Native Chart Kit
- **Platform**: Expo SDK 50

### Patrones de Diseño

1. **Container/Presentational Pattern**
   - Separación de lógica y presentación
   - Componentes reutilizables

2. **Context Pattern**
   - AuthContext para autenticación
   - Estado global sin Redux

3. **Hooks Pattern**
   - useState para estado local
   - useEffect para efectos secundarios
   - Custom hooks para lógica reutilizable

## 📁 Estructura de Archivos

```
src/
├── screens/              # Pantallas principales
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
├── navigation/           # Sistema de navegación
│   └── AppNavigator.js   # Stack + Tab Navigation
│
├── contexts/             # Contextos globales
│   └── AuthContext.js    # Autenticación y usuario
│
├── services/             # Servicios y APIs
│   └── mockData.js       # Datos de prueba
│
├── components/           # Componentes reutilizables
│   └── (componentes compartidos)
│
├── constants/            # Constantes de la app
│   └── theme.js          # Colores, tamaños, etc.
│
└── utils/                # Utilidades
    └── (helpers)
```

## 🎨 Sistema de Diseño

### Paleta de Colores

```javascript
COLORS = {
  // Colores principales
  primary: '#2563EB',      // Azul - Elementos principales
  secondary: '#64748B',    // Gris - Elementos secundarios
  success: '#10B981',      // Verde - Éxito y completado
  warning: '#F59E0B',      // Amarillo - Advertencias
  danger: '#EF4444',       // Rojo - Errores y crítico
  info: '#3B82F6',         // Azul claro - Información
  
  // Estados de tickets
  open: '#2563EB',         // Azul - Abierto
  inProgress: '#F59E0B',   // Amarillo - En proceso
  critical: '#EF4444',     // Rojo - Crítico
  resolved: '#10B981',     // Verde - Resuelto
  
  // Fondos
  background: '#F8FAFC',   // Fondo general
  white: '#FFFFFF',        // Blanco
  lightGray: '#F1F5F9',    // Gris claro
  mediumGray: '#E2E8F0',   // Gris medio
  darkGray: '#475569',     // Gris oscuro
  
  // Textos
  textPrimary: '#1E293B',  // Texto principal
  textSecondary: '#64748B', // Texto secundario
  textLight: '#94A3B8',    // Texto claro
}
```

### Tamaños

```javascript
SIZES = {
  // Espaciado
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  
  // Fuentes
  fontXs: 12,
  fontSm: 14,
  fontMd: 16,
  fontLg: 18,
  fontXl: 24,
  fontXxl: 32,
  
  // Border radius
  radiusSm: 8,
  radiusMd: 12,
  radiusLg: 16,
  radiusXl: 24,
}
```

## 🔐 Sistema de Autenticación

### AuthContext

```javascript
// Estado del usuario
{
  id: string,
  name: string,
  email: string,
  role: 'Administrador' | 'Técnico' | 'Usuario Final',
  avatar: string,
  phone: string,
}

// Métodos disponibles
- login(email, password, role)
- logout()
- updateUser(userData)
- isAuthenticated: boolean
- loading: boolean
```

### Roles y Permisos

1. **Administrador**
   - Acceso completo a todos los módulos
   - Gestión de usuarios
   - Configuración de SLA
   - Reportes avanzados

2. **Técnico**
   - Gestión de tickets asignados
   - Actualización de estado
   - Creación de artículos KB
   - Ver reportes de rendimiento

3. **Usuario Final**
   - Creación de tickets
   - Seguimiento de tickets propios
   - Consulta de KB
   - Evaluación de servicio

## 🛣️ Sistema de Navegación

### Estructura de Navegación

```
AppNavigator (Stack)
  ├── Login (No autenticado)
  │
  └── MainTabs (Autenticado)
      ├── Dashboard (Tab)
      ├── Modules (Tab)
      ├── Tickets (Tab)
      └── Profile (Tab)
      
  ├── Incidents (Stack Screen)
  ├── Technicians (Stack Screen)
  ├── Reports (Stack Screen)
  ├── Knowledge (Stack Screen)
  ├── Feedback (Stack Screen)
  ├── SLA (Stack Screen)
  └── Settings (Stack Screen)
```

### Navegación entre Pantallas

```javascript
// Navegación básica
navigation.navigate('ScreenName')

// Con parámetros
navigation.navigate('TicketDetail', { ticket: ticketData })

// Volver atrás
navigation.goBack()

// Resetear stack
navigation.reset({
  index: 0,
  routes: [{ name: 'Home' }],
})
```

## 💾 Gestión de Datos

### AsyncStorage

```javascript
// Guardar datos
await AsyncStorage.setItem('user', JSON.stringify(userData))

// Obtener datos
const userData = await AsyncStorage.getItem('user')
const user = JSON.parse(userData)

// Eliminar datos
await AsyncStorage.removeItem('user')

// Limpiar todo
await AsyncStorage.clear()
```

### Estructura de Datos

#### Ticket
```javascript
{
  id: string,
  title: string,
  description: string,
  status: 'Abierto' | 'En Proceso' | 'Pendiente' | 'Resuelto' | 'Cerrado',
  priority: 'Baja' | 'Media' | 'Alta' | 'Crítica',
  department: string,
  category: 'Hardware' | 'Software' | 'Red',
  assignedTo: string,
  createdAt: string (ISO),
  createdBy: string,
  comments: Comment[],
  resolvedAt?: string (ISO),
}
```

#### Incident
```javascript
{
  id: string,
  title: string,
  description: string,
  status: 'Activa' | 'Resuelta',
  type: 'Hardware' | 'Software' | 'Red',
  affectedUsers: number,
  responseTime: string,
  resolutionTime: string,
  createdAt: string (ISO),
  resolvedAt?: string (ISO),
}
```

#### Technician
```javascript
{
  id: string,
  name: string,
  specialty: string,
  status: 'Disponible' | 'Ocupado',
  avatar: string,
  activeTickets: number,
  resolvedToday: number,
  avgResponseTime: string,
  avgResolutionTime: string,
  satisfaction: number (0-5),
  schedule: string,
}
```

## 🔌 Integración con APIs

### Estructura de Servicios

```javascript
// src/services/api.js
const API_URL = 'https://api.example.com';

export const ticketService = {
  // Obtener todos los tickets
  getAll: async () => {
    const response = await fetch(`${API_URL}/tickets`);
    return response.json();
  },
  
  // Obtener ticket por ID
  getById: async (id) => {
    const response = await fetch(`${API_URL}/tickets/${id}`);
    return response.json();
  },
  
  // Crear ticket
  create: async (ticketData) => {
    const response = await fetch(`${API_URL}/tickets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(ticketData),
    });
    return response.json();
  },
  
  // Actualizar ticket
  update: async (id, ticketData) => {
    const response = await fetch(`${API_URL}/tickets/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(ticketData),
    });
    return response.json();
  },
  
  // Eliminar ticket
  delete: async (id) => {
    const response = await fetch(`${API_URL}/tickets/${id}`, {
      method: 'DELETE',
    });
    return response.json();
  },
};
```

### Manejo de Errores

```javascript
try {
  const tickets = await ticketService.getAll();
  setTickets(tickets);
} catch (error) {
  console.error('Error fetching tickets:', error);
  Alert.alert('Error', 'No se pudieron cargar los tickets');
}
```

## 📊 Componentes Personalizados

### StatCard

```javascript
<StatCard
  icon="ticket-outline"
  count={5}
  title="Tickets Abiertos"
  color={COLORS.primary}
/>
```

### TicketCard

```javascript
<TicketCard
  ticket={ticketData}
  onPress={() => navigation.navigate('TicketDetail')}
/>
```

### TechnicianCard

```javascript
<TechnicianCard
  technician={techData}
  onPress={() => handleAssign(techData.id)}
/>
```

## 🎯 Optimizaciones

### Performance

1. **FlatList Optimizado**
```javascript
<FlatList
  data={tickets}
  renderItem={renderTicket}
  keyExtractor={item => item.id}
  removeClippedSubviews={true}
  maxToRenderPerBatch={10}
  updateCellsBatchingPeriod={50}
  initialNumToRender={10}
  windowSize={10}
/>
```

2. **Memoización**
```javascript
const MemoizedTicketCard = React.memo(TicketCard);
```

3. **useMemo y useCallback**
```javascript
const filteredTickets = useMemo(() => {
  return tickets.filter(t => t.status === 'Abierto');
}, [tickets]);

const handlePress = useCallback(() => {
  navigation.navigate('Details');
}, [navigation]);
```

### Carga de Imágenes

```javascript
<Image
  source={{ uri: imageUrl }}
  style={styles.image}
  resizeMode="cover"
  loadingIndicatorSource={require('./loading.gif')}
/>
```

## 🧪 Testing

### Unit Tests (Jest)

```javascript
// __tests__/AuthContext.test.js
import { renderHook, act } from '@testing-library/react-hooks';
import { AuthProvider, useAuth } from '../AuthContext';

test('login sets user data', async () => {
  const { result } = renderHook(() => useAuth(), {
    wrapper: AuthProvider,
  });
  
  await act(async () => {
    await result.current.login('test@example.com', 'password');
  });
  
  expect(result.current.isAuthenticated).toBe(true);
  expect(result.current.user.email).toBe('test@example.com');
});
```

### Integration Tests

```javascript
// __tests__/TicketFlow.test.js
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import TicketsScreen from '../screens/TicketsScreen';

test('create ticket flow', async () => {
  const { getByText, getByPlaceholderText } = render(<TicketsScreen />);
  
  fireEvent.press(getByText('Crear Ticket'));
  fireEvent.changeText(getByPlaceholderText('Título'), 'Test Ticket');
  fireEvent.press(getByText('Guardar'));
  
  await waitFor(() => {
    expect(getByText('Test Ticket')).toBeTruthy();
  });
});
```

## 🔒 Seguridad

### Mejores Prácticas

1. **Almacenamiento Seguro**
```javascript
import * as SecureStore from 'expo-secure-store';

// Guardar token de forma segura
await SecureStore.setItemAsync('token', authToken);

// Obtener token
const token = await SecureStore.getItemAsync('token');
```

2. **Validación de Inputs**
```javascript
const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

const validatePassword = (password) => {
  return password.length >= 8;
};
```

3. **Sanitización**
```javascript
const sanitizeInput = (input) => {
  return input.trim().replace(/[<>]/g, '');
};
```

## 📱 Plataformas Soportadas

### iOS
- Versión mínima: iOS 13.0
- Dispositivos: iPhone, iPad
- Características: Face ID, Touch ID

### Android
- Versión mínima: Android 5.0 (API 21)
- Dispositivos: Teléfonos, Tablets
- Características: Biometric Auth

### Web (Expo)
- Navegadores modernos
- Responsive design
- PWA compatible

## 🚀 Deployment

### Build Android (APK)

```bash
expo build:android
```

### Build iOS (IPA)

```bash
expo build:ios
```

### Publicar a App Store

```bash
expo upload:ios
```

### Publicar a Play Store

```bash
expo upload:android
```

## 📈 Métricas y Analytics

### Eventos a Trackear

1. **Autenticación**
   - Login exitoso
   - Login fallido
   - Logout

2. **Tickets**
   - Ticket creado
   - Ticket actualizado
   - Ticket resuelto
   - Ticket cerrado

3. **Navegación**
   - Pantallas visitadas
   - Tiempo en pantalla
   - Flujos de usuario

### Implementación con Firebase Analytics

```javascript
import analytics from '@react-native-firebase/analytics';

// Evento de login
await analytics().logLogin({ method: 'email' });

// Evento personalizado
await analytics().logEvent('ticket_created', {
  ticket_id: ticketId,
  priority: priority,
  category: category,
});

// Screen tracking
await analytics().logScreenView({
  screen_name: 'Dashboard',
  screen_class: 'DashboardScreen',
});
```

## 🔄 Actualización de Versiones

### Over-The-Air (OTA) Updates con Expo

```bash
# Publicar actualización
expo publish

# Usuarios reciben actualización automáticamente
```

### Versionado Semántico

- **MAJOR**: Cambios incompatibles en la API
- **MINOR**: Nuevas funcionalidades compatibles
- **PATCH**: Correcciones de bugs

Ejemplo: `1.2.3`
- 1: Major version
- 2: Minor version
- 3: Patch version

## 📝 Changelog

### v1.0.0 (Actual)
- ✅ Todos los módulos implementados
- ✅ Autenticación completa
- ✅ Dashboard interactivo
- ✅ Sistema de tickets funcional
- ✅ Gestión de incidencias
- ✅ Gestión de técnicos
- ✅ Base de conocimientos
- ✅ Sistema de reportes
- ✅ Retroalimentación
- ✅ Gestión de SLA
- ✅ Configuración completa

## 🤝 Contribución

### Estándares de Código

1. **ESLint**
```javascript
// .eslintrc.js
module.exports = {
  extends: ['airbnb', 'prettier'],
  rules: {
    'react/prop-types': 'off',
    'react-native/no-inline-styles': 'warn',
  },
};
```

2. **Prettier**
```javascript
// .prettierrc
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "es5",
  "printWidth": 80
}
```

3. **Commit Messages**
```
feat: Add new ticket creation form
fix: Resolve navigation issue on Android
docs: Update README with installation steps
style: Format code with Prettier
refactor: Simplify authentication logic
test: Add unit tests for AuthContext
```

## 📞 Soporte Técnico

- **Documentación**: docs.mesaservicios.com
- **Issues**: github.com/mesaservicios/app/issues
- **Email**: dev@mesaservicios.com
- **Discord**: discord.gg/mesaservicios

---

**Versión del Documento**: 1.0.0
**Última Actualización**: Enero 2024
