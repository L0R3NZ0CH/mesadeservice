import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { login, loginWithBiometric, loginWithSSO } = useAuth();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Por favor ingresa tu correo y contraseña');
      return;
    }

    setIsLoading(true);
    const result = await login(email, password, rememberMe);
    setIsLoading(false);

    if (!result.success) {
      Alert.alert('Error', result.error || 'No se pudo iniciar sesión');
    }
  };

  const handleBiometric = async () => {
    const result = await loginWithBiometric();
    if (!result.success) {
      Alert.alert('Error', result.error || 'No se pudo autenticar');
    }
  };

  const handleSSO = async (provider) => {
    const result = await loginWithSSO(provider);
    if (!result.success) {
      Alert.alert('Info', 'SSO próximamente disponible');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Logo y título */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Ionicons name="desktop-outline" size={48} color={COLORS.primary} />
          </View>
          <Text style={styles.title}>Mesa de Servicios</Text>
          <Text style={styles.subtitle}>
            Gestión de soporte técnico empresarial
          </Text>
        </View>

        {/* Formulario */}
        <View style={styles.formContainer}>
          <Text style={styles.formTitle}>Iniciar Sesión</Text>
          <Text style={styles.formSubtitle}>
            Ingresa tus credenciales para acceder
          </Text>

          {/* Email */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Correo electrónico</Text>
            <View style={styles.inputWrapper}>
              <Ionicons
                name="mail-outline"
                size={20}
                color={COLORS.textSecondary}
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.input}
                placeholder="usuario@empresa.com"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>
          </View>

          {/* Password */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Contraseña</Text>
            <View style={styles.inputWrapper}>
              <Ionicons
                name="lock-closed-outline"
                size={20}
                color={COLORS.textSecondary}
                style={styles.inputIcon}
              />
              <TextInput
                style={[styles.input, { flex: 1 }]}
                placeholder="••••••••"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons
                  name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                  size={20}
                  color={COLORS.textSecondary}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Remember me y Forgot password */}
          <View style={styles.optionsRow}>
            <TouchableOpacity
              style={styles.checkboxContainer}
              onPress={() => setRememberMe(!rememberMe)}
            >
              <View
                style={[
                  styles.checkbox,
                  rememberMe && styles.checkboxChecked,
                ]}
              >
                {rememberMe && (
                  <Ionicons name="checkmark" size={16} color={COLORS.textWhite} />
                )}
              </View>
              <Text style={styles.checkboxLabel}>Recordarme</Text>
            </TouchableOpacity>

            <TouchableOpacity>
              <Text style={styles.forgotPassword}>
                ¿Olvidaste tu contraseña?
              </Text>
            </TouchableOpacity>
          </View>

          {/* Login button */}
          <TouchableOpacity
            style={[styles.loginButton, isLoading && styles.loginButtonDisabled]}
            onPress={handleLogin}
            disabled={isLoading}
          >
            <Text style={styles.loginButtonText}>
              {isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
            </Text>
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>O CONTINÚA CON</Text>
            <View style={styles.divider} />
          </View>

          {/* Alternative login methods */}
          <View style={styles.altMethodsContainer}>
            <TouchableOpacity
              style={styles.altMethodButton}
              onPress={handleBiometric}
            >
              <Ionicons name="finger-print" size={24} color={COLORS.primary} />
              <Text style={styles.altMethodText}>Biométrica</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.altMethodButton}
              onPress={() => handleSSO('microsoft')}
            >
              <Ionicons name="business-outline" size={24} color={COLORS.primary} />
              <Text style={styles.altMethodText}>SSO</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick access demo */}
        <View style={styles.demoContainer}>
          <Text style={styles.demoTitle}>Acceso Rápido (Demo)</Text>
          <Text style={styles.demoSubtitle}>Ingresa como diferentes roles</Text>
          
          <TouchableOpacity
            style={styles.demoButton}
            onPress={() => {
              setEmail('admin@empresa.com');
              setPassword('admin123');
            }}
          >
            <Text style={styles.demoButtonText}>Ingresar como Administrador</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.demoButton}
            onPress={() => {
              setEmail('tecnico@empresa.com');
              setPassword('tecnico123');
            }}
          >
            <Text style={styles.demoButtonText}>Ingresar como Técnico</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.demoButton}
            onPress={() => {
              setEmail('usuario@empresa.com');
              setPassword('usuario123');
            }}
          >
            <Text style={styles.demoButtonText}>Ingresar como Usuario Final</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContainer: {
    flexGrow: 1,
    padding: SIZES.padding,
  },
  header: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 32,
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    ...SHADOWS.medium,
  },
  title: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  formContainer: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: SIZES.radiusLarge,
    padding: SIZES.paddingLarge,
    ...SHADOWS.medium,
  },
  formTitle: {
    fontSize: SIZES.h3,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  formSubtitle: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginBottom: 24,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: SIZES.small,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.lightBlue,
    borderRadius: SIZES.radius,
    paddingHorizontal: 12,
    height: 50,
  },
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: SIZES.body,
    color: COLORS.textPrimary,
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: COLORS.border,
    marginRight: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  checkboxLabel: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
  },
  forgotPassword: {
    fontSize: SIZES.small,
    color: COLORS.primary,
    fontWeight: '600',
  },
  loginButton: {
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.radius,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    ...SHADOWS.medium,
  },
  loginButtonDisabled: {
    opacity: 0.6,
  },
  loginButtonText: {
    color: COLORS.textWhite,
    fontSize: SIZES.body,
    fontWeight: 'bold',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },
  dividerText: {
    fontSize: SIZES.tiny,
    color: COLORS.textLight,
    marginHorizontal: 12,
    fontWeight: '600',
  },
  altMethodsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  altMethodButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.lightBlue,
    borderRadius: SIZES.radius,
    padding: 12,
    marginHorizontal: 4,
  },
  altMethodText: {
    fontSize: SIZES.small,
    color: COLORS.primary,
    fontWeight: '600',
    marginLeft: 8,
  },
  demoContainer: {
    marginTop: 24,
    padding: 16,
    backgroundColor: COLORS.cardBackground,
    borderRadius: SIZES.radius,
    ...SHADOWS.small,
  },
  demoTitle: {
    fontSize: SIZES.body,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  demoSubtitle: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginBottom: 12,
  },
  demoButton: {
    backgroundColor: COLORS.lightBlue,
    borderRadius: SIZES.radiusSmall,
    padding: 12,
    marginTop: 8,
  },
  demoButtonText: {
    fontSize: SIZES.small,
    color: COLORS.primary,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default LoginScreen;
