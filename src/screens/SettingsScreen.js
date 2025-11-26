import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';

export default function SettingsScreen({ navigation }) {
  const { user, logout } = useAuth();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>Configuración</Text>
          <Text style={styles.headerSubtitle}>Personaliza tu experiencia</Text>
        </View>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.profileSection}>
          <Icon name="account" size={32} color={COLORS.white} />
          <Text style={styles.profileTitle}>Perfil de Usuario</Text>
          
          <View style={styles.profileCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{user?.avatar}</Text>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>{user?.name}</Text>
              <Text style={styles.profileEmail}>{user?.email}</Text>
              <View style={styles.roleBadge}>
                <Text style={styles.roleText}>{user?.role}</Text>
              </View>
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Nombre completo</Text>
            <TextInput style={styles.input} value={user?.name} />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Correo electrónico</Text>
            <TextInput style={styles.input} value={user?.email} keyboardType="email-address" />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Teléfono</Text>
            <TextInput style={styles.input} value={user?.phone} keyboardType="phone-pad" />
          </View>

          <TouchableOpacity style={styles.saveButton}>
            <Text style={styles.saveButtonText}>Guardar Cambios</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.notificationsSection}>
          <Icon name="bell" size={24} color={COLORS.textPrimary} />
          <Text style={styles.sectionTitle}>Notificaciones</Text>
          <Text style={styles.sectionSubtitle}>Configura cómo quieres recibir alertas</Text>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={logout}>
          <Icon name="logout" size={20} color={COLORS.danger} />
          <Text style={styles.logoutText}>Cerrar Sesión</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: SIZES.lg, backgroundColor: COLORS.white, borderBottomWidth: 1, borderBottomColor: COLORS.mediumGray },
  headerTitle: { fontSize: SIZES.fontLg, fontWeight: 'bold', color: COLORS.textPrimary },
  headerSubtitle: { fontSize: SIZES.fontSm, color: COLORS.textSecondary },
  content: { flex: 1 },
  profileSection: { backgroundColor: COLORS.white, margin: SIZES.md, padding: SIZES.lg, borderRadius: SIZES.radiusMd },
  profileTitle: { fontSize: SIZES.fontMd, fontWeight: 'bold', color: COLORS.textPrimary, marginTop: SIZES.sm, marginBottom: SIZES.md },
  profileCard: { flexDirection: 'row', alignItems: 'center', marginBottom: SIZES.lg },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center', marginRight: SIZES.md },
  avatarText: { fontSize: 24, fontWeight: 'bold', color: COLORS.white },
  profileInfo: { flex: 1 },
  profileName: { fontSize: SIZES.fontLg, fontWeight: 'bold', color: COLORS.textPrimary },
  profileEmail: { fontSize: SIZES.fontSm, color: COLORS.textSecondary, marginTop: 2 },
  roleBadge: { backgroundColor: COLORS.primary + '20', paddingHorizontal: SIZES.sm, paddingVertical: 4, borderRadius: 4, alignSelf: 'flex-start', marginTop: 4 },
  roleText: { fontSize: SIZES.fontXs, fontWeight: '600', color: COLORS.primary },
  inputGroup: { marginBottom: SIZES.md },
  label: { fontSize: SIZES.fontSm, fontWeight: '600', color: COLORS.textPrimary, marginBottom: SIZES.xs },
  input: { backgroundColor: COLORS.lightGray, borderRadius: SIZES.radiusSm, padding: SIZES.md, fontSize: SIZES.fontMd },
  saveButton: { backgroundColor: COLORS.primary, borderRadius: SIZES.radiusSm, padding: SIZES.md, alignItems: 'center', marginTop: SIZES.sm },
  saveButtonText: { fontSize: SIZES.fontMd, fontWeight: 'bold', color: COLORS.white },
  notificationsSection: { backgroundColor: COLORS.white, margin: SIZES.md, padding: SIZES.lg, borderRadius: SIZES.radiusMd },
  sectionTitle: { fontSize: SIZES.fontMd, fontWeight: 'bold', color: COLORS.textPrimary, marginTop: SIZES.sm },
  sectionSubtitle: { fontSize: SIZES.fontSm, color: COLORS.textSecondary, marginTop: 4 },
  logoutButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.white, margin: SIZES.md, padding: SIZES.md, borderRadius: SIZES.radiusSm, borderWidth: 1, borderColor: COLORS.danger },
  logoutText: { fontSize: SIZES.fontMd, fontWeight: '600', color: COLORS.danger, marginLeft: SIZES.sm },
});
