import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';

export default function SLAScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>Gestión de SLA</Text>
          <Text style={styles.headerSubtitle}>Acuerdos de nivel de servicio</Text>
        </View>
        <TouchableOpacity>
          <Icon name="cog" size={24} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.complianceCard}>
          <Text style={styles.cardTitle}>Estado de Cumplimiento</Text>
          <Text style={styles.cardSubtitle}>Panorama general de SLA</Text>
          
          <Text style={styles.complianceRate}>83.3%</Text>
          <Text style={styles.complianceLabel}>Tasa de Cumplimiento</Text>
          
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '83.3%' }]} />
          </View>

          <View style={styles.complianceStats}>
            <View style={[styles.complianceBox, { backgroundColor: COLORS.success + '20' }]}>
              <Icon name="check-circle" size={32} color={COLORS.success} />
              <Text style={styles.complianceNumber}>5</Text>
              <Text style={styles.complianceLabel}>Cumplidos</Text>
            </View>
            <View style={[styles.complianceBox, { backgroundColor: COLORS.warning + '20' }]}>
              <Icon name="alert-circle" size={32} color={COLORS.warning} />
              <Text style={styles.complianceNumber}>0</Text>
              <Text style={styles.complianceLabel}>En Riesgo</Text>
            </View>
            <View style={[styles.complianceBox, { backgroundColor: COLORS.danger + '20' }]}>
              <Icon name="close-circle" size={32} color={COLORS.danger} />
              <Text style={styles.complianceNumber}>1</Text>
              <Text style={styles.complianceLabel}>Incumplidos</Text>
            </View>
          </View>
        </View>

        <View style={styles.configCard}>
          <View style={styles.configHeader}>
            <Text style={styles.configTitle}>Configuración de SLA</Text>
            <Icon name="cog" size={20} color={COLORS.primary} />
          </View>
          <Text style={styles.configSubtitle}>Tiempos establecidos por prioridad</Text>

          <View style={styles.slaConfig}>
            <View style={styles.slaRow}>
              <Text style={styles.priorityLabel}>Prioridad Crítica</Text>
              <View style={styles.slaDetails}>
                <View style={styles.slaItem}>
                  <Text style={styles.slaLabel}>Respuesta</Text>
                  <Text style={styles.slaValue}>15 min</Text>
                </View>
                <View style={styles.slaItem}>
                  <Text style={styles.slaLabel}>Resolución</Text>
                  <Text style={styles.slaValue}>4 hrs</Text>
                </View>
                <View style={styles.slaItem}>
                  <Text style={styles.slaLabel}>Escalación</Text>
                  <Text style={styles.slaValue}>2 hrs</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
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
  complianceCard: { backgroundColor: COLORS.white, margin: SIZES.md, padding: SIZES.lg, borderRadius: SIZES.radiusMd },
  cardTitle: { fontSize: SIZES.fontLg, fontWeight: 'bold', color: COLORS.textPrimary },
  cardSubtitle: { fontSize: SIZES.fontSm, color: COLORS.textSecondary, marginBottom: SIZES.lg },
  complianceRate: { fontSize: 48, fontWeight: 'bold', color: COLORS.primary, textAlign: 'center', marginVertical: SIZES.sm },
  complianceLabel: { fontSize: SIZES.fontSm, color: COLORS.textSecondary, textAlign: 'center', marginBottom: SIZES.md },
  progressBar: { height: 12, backgroundColor: COLORS.lightGray, borderRadius: 6, marginBottom: SIZES.lg },
  progressFill: { height: '100%', backgroundColor: COLORS.success, borderRadius: 6 },
  complianceStats: { flexDirection: 'row', gap: SIZES.sm },
  complianceBox: { flex: 1, padding: SIZES.md, borderRadius: SIZES.radiusSm, alignItems: 'center' },
  complianceNumber: { fontSize: SIZES.fontXl, fontWeight: 'bold', color: COLORS.textPrimary, marginTop: 4 },
  configCard: { backgroundColor: COLORS.white, margin: SIZES.md, padding: SIZES.lg, borderRadius: SIZES.radiusMd },
  configHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  configTitle: { fontSize: SIZES.fontMd, fontWeight: 'bold', color: COLORS.textPrimary },
  configSubtitle: { fontSize: SIZES.fontSm, color: COLORS.textSecondary, marginTop: 4, marginBottom: SIZES.md },
  slaConfig: { marginTop: SIZES.md },
  slaRow: { borderWidth: 1, borderColor: COLORS.danger, borderRadius: SIZES.radiusSm, padding: SIZES.md, marginBottom: SIZES.md },
  priorityLabel: { fontSize: SIZES.fontMd, fontWeight: 'bold', color: COLORS.danger, marginBottom: SIZES.sm },
  slaDetails: { flexDirection: 'row', justifyContent: 'space-between' },
  slaItem: { flex: 1 },
  slaLabel: { fontSize: SIZES.fontXs, color: COLORS.textSecondary },
  slaValue: { fontSize: SIZES.fontMd, fontWeight: 'bold', color: COLORS.textPrimary, marginTop: 2 },
});
