import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';
import { getTechnicians } from '../services/dataService';

export default function TechniciansScreen({ navigation }) {
  const technicians = getTechnicians();
  const availableTechs = technicians.filter(t => t.status === 'available');
  const totalResolved = technicians.reduce((sum, tech) => sum + tech.ticketsResolved, 0);

  const getStatusText = (status) => {
    switch (status) {
      case 'available':
        return 'Disponible';
      case 'busy':
        return 'Ocupado';
      default:
        return 'No disponible';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'available':
        return COLORS.success;
      case 'busy':
        return COLORS.warning;
      default:
        return COLORS.textSecondary;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>Gestión de Técnicos</Text>
          <Text style={styles.headerSubtitle}>Personal de soporte técnico</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.statusCards}>
        <View style={[styles.statusCard, { backgroundColor: COLORS.success }]}>
          <Text style={styles.statusNumber}>{availableTechs.length}</Text>
          <Text style={styles.statusLabel}>Disponibles</Text>
        </View>
        <View style={[styles.statusCard, { backgroundColor: COLORS.primary }]}>
          <Text style={styles.statusNumber}>{totalResolved}</Text>
          <Text style={styles.statusLabel}>Total Resueltos</Text>
        </View>
      </View>

      <View style={styles.performanceCard}>
        <Ionicons name="bar-chart-outline" size={24} color={COLORS.primary} />
        <Text style={styles.performanceTitle}>Rendimiento del Equipo</Text>
        
        <View style={styles.performanceItem}>
          <Text style={styles.performanceLabel}>Tiempo Promedio de Respuesta</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '70%', backgroundColor: COLORS.primary }]} />
          </View>
          <Text style={styles.performanceValue}>15.7 min</Text>
        </View>

        <View style={styles.performanceItem}>
          <Text style={styles.performanceLabel}>Tiempo Promedio de Resolución</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '50%', backgroundColor: COLORS.warning }]} />
          </View>
          <Text style={styles.performanceValue}>2.5 hrs</Text>
        </View>

        <View style={styles.performanceItem}>
          <Text style={styles.performanceLabel}>Satisfacción Promedio</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '96%', backgroundColor: COLORS.success }]} />
          </View>
          <Text style={styles.performanceValue}>4.8 / 5.0</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Equipo Técnico</Text>
      <ScrollView style={styles.techniciansList}>
        {technicians.map(tech => {
          const statusColor = getStatusColor(tech.status);
          const statusText = getStatusText(tech.status);
          const initials = tech.name.split(' ').map(n => n[0]).join('').substring(0, 2);
          
          return (
            <View key={tech.id} style={styles.techCard}>
              <View style={styles.techHeader}>
                <View style={[styles.avatar, { backgroundColor: statusColor }]}>
                  <Text style={styles.avatarText}>{initials}</Text>
                </View>
                <View style={styles.techInfo}>
                  <Text style={styles.techName}>{tech.name}</Text>
                  <Text style={styles.techSpecialty}>{tech.specialty}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: statusColor + '20' }]}>
                  <Text style={[styles.statusText, { color: statusColor }]}>{statusText}</Text>
                </View>
              </View>

              <View style={styles.techStats}>
                <View style={styles.techStat}>
                  <Ionicons name="ticket-outline" size={16} color={COLORS.primary} />
                  <Text style={styles.statText}>{tech.currentLoad} activos</Text>
                </View>
                <View style={styles.techStat}>
                  <Ionicons name="checkmark-circle-outline" size={16} color={COLORS.success} />
                  <Text style={styles.statText}>{tech.ticketsResolved} resueltos</Text>
                </View>
                <View style={styles.techStat}>
                  <Ionicons name="star" size={16} color={COLORS.warning} />
                  <Text style={styles.statText}>{tech.rating}/5.0</Text>
                </View>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    padding: SIZES.padding, 
    backgroundColor: COLORS.cardBackground, 
    borderBottomWidth: 1, 
    borderBottomColor: COLORS.border,
    ...SHADOWS.small,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.lightBlue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { fontSize: SIZES.h3, fontWeight: 'bold', color: COLORS.textPrimary },
  headerSubtitle: { fontSize: SIZES.small, color: COLORS.textSecondary },
  statusCards: { flexDirection: 'row', padding: SIZES.padding, gap: SIZES.paddingSmall },
  statusCard: { flex: 1, padding: SIZES.padding, borderRadius: SIZES.radiusLarge, alignItems: 'center', ...SHADOWS.medium },
  statusNumber: { fontSize: 32, fontWeight: 'bold', color: COLORS.textWhite },
  statusLabel: { fontSize: SIZES.small, color: COLORS.textWhite, marginTop: 4 },
  performanceCard: { backgroundColor: COLORS.cardBackground, margin: SIZES.padding, padding: SIZES.padding, borderRadius: SIZES.radiusLarge, ...SHADOWS.small },
  performanceTitle: { fontSize: SIZES.h4, fontWeight: 'bold', color: COLORS.textPrimary, marginTop: SIZES.paddingSmall, marginBottom: SIZES.padding },
  performanceItem: { marginBottom: SIZES.padding },
  performanceLabel: { fontSize: SIZES.small, color: COLORS.textSecondary, marginBottom: 4 },
  progressBar: { height: 8, backgroundColor: COLORS.borderLight, borderRadius: 4, overflow: 'hidden', marginBottom: 4 },
  progressFill: { height: '100%', borderRadius: 4 },
  performanceValue: { fontSize: SIZES.small, fontWeight: '600', color: COLORS.textPrimary, textAlign: 'right' },
  sectionTitle: { fontSize: SIZES.h4, fontWeight: 'bold', color: COLORS.textPrimary, paddingHorizontal: SIZES.padding, marginBottom: SIZES.paddingSmall },
  techniciansList: { flex: 1, padding: SIZES.padding },
  techCard: { backgroundColor: COLORS.cardBackground, borderRadius: SIZES.radius, padding: SIZES.padding, marginBottom: SIZES.padding, ...SHADOWS.small },
  techHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: SIZES.padding },
  avatar: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginRight: SIZES.padding },
  avatarText: { fontSize: 20, fontWeight: 'bold', color: COLORS.textWhite },
  techInfo: { flex: 1 },
  techName: { fontSize: SIZES.body, fontWeight: '600', color: COLORS.textPrimary },
  techSpecialty: { fontSize: SIZES.small, color: COLORS.textSecondary },
  statusBadge: { paddingHorizontal: SIZES.paddingSmall, paddingVertical: 4, borderRadius: 4 },
  statusText: { fontSize: SIZES.tiny, fontWeight: 'bold' },
  techStats: { flexDirection: 'row', justifyContent: 'space-around' },
  techStat: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  statText: { fontSize: SIZES.small, color: COLORS.textSecondary },
});
