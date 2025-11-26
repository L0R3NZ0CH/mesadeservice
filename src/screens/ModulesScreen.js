import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const { width } = Dimensions.get('window');

const ModulesScreen = ({ navigation }) => {
  const { user } = useAuth();

  const modules = [
    {
      id: 'tickets',
      title: 'Tickets',
      icon: 'ticket-outline',
      color: COLORS.primary,
      screen: 'Tickets',
      description: 'Gestión de tickets de soporte',
    },
    {
      id: 'incidents',
      title: 'Incidencias',
      icon: 'alert-circle-outline',
      color: '#FF6B35',
      screen: 'Incidents',
      description: 'Registro de incidencias',
    },
    {
      id: 'technicians',
      title: 'Técnicos',
      icon: 'people-outline',
      color: COLORS.success,
      screen: 'Technicians',
      description: 'Personal de soporte técnico',
      adminOnly: true,
    },
    {
      id: 'knowledge',
      title: 'Base de Conocimientos',
      icon: 'book-outline',
      color: '#9333EA',
      screen: 'KnowledgeBase',
      description: 'Artículos y soluciones',
    },
    {
      id: 'reports',
      title: 'Reportes',
      icon: 'bar-chart-outline',
      color: '#6366F1',
      screen: 'Reports',
      description: 'Métricas y análisis',
      adminOnly: true,
    },
    {
      id: 'feedback',
      title: 'Retroalimentación',
      icon: 'star-outline',
      color: '#EC4899',
      screen: 'Feedback',
      description: 'Evaluación de servicio',
    },
    {
      id: 'sla',
      title: 'SLA',
      icon: 'time-outline',
      color: COLORS.warning,
      screen: 'SLA',
      description: 'Acuerdos de nivel de servicio',
      adminOnly: true,
    },
    {
      id: 'settings',
      title: 'Configuración',
      icon: 'settings-outline',
      color: '#6B7280',
      screen: 'Settings',
      description: 'Personaliza tu experiencia',
    },
  ];

  const ModuleCard = ({ module }) => {
    // Verificar si el módulo requiere permisos de admin
    if (module.adminOnly && user?.role !== 'admin') {
      return null;
    }

    return (
      <TouchableOpacity
        style={styles.moduleCard}
        onPress={() => navigation.navigate(module.screen)}
        activeOpacity={0.7}
      >
        <View style={[styles.iconContainer, { backgroundColor: module.color + '20' }]}>
          <Ionicons name={module.icon} size={32} color={module.color} />
        </View>
        <Text style={styles.moduleTitle}>{module.title}</Text>
        <Text style={styles.moduleDescription} numberOfLines={2}>
          {module.description}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Módulos del Sistema</Text>
        <Text style={styles.subtitle}>
          Accede a las diferentes funcionalidades
        </Text>
      </View>

      <View style={styles.modulesGrid}>
        {modules.map((module) => (
          <ModuleCard key={module.id} module={module} />
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    padding: SIZES.padding,
    paddingTop: 24,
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
  },
  modulesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: SIZES.paddingSmall,
  },
  moduleCard: {
    width: (width - 48) / 2,
    backgroundColor: COLORS.cardBackground,
    borderRadius: SIZES.radiusLarge,
    padding: SIZES.padding,
    margin: SIZES.paddingSmall,
    alignItems: 'center',
    ...SHADOWS.medium,
  },
  iconContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  moduleTitle: {
    fontSize: SIZES.body,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: 8,
    textAlign: 'center',
  },
  moduleDescription: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
  },
});

export default ModulesScreen;
