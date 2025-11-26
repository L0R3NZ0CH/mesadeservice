import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';

export default function ReportsScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>Reportes y Análisis</Text>
          <Text style={styles.headerSubtitle}>Métricas de rendimiento</Text>
        </View>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.summaryCard}>
          <Text style={styles.cardTitle}>Resumen Ejecutivo</Text>
          <Text style={styles.cardSubtitle}>Indicadores clave de rendimiento</Text>

          <View style={styles.metricsGrid}>
            <View style={[styles.metricCard, { backgroundColor: COLORS.primary }]}>
              <Text style={styles.metricNumber}>6</Text>
              <Text style={styles.metricLabel}>Total de Tickets</Text>
              <Text style={styles.metricChange}>+12% vs mes anterior</Text>
            </View>
            <View style={[styles.metricCard, { backgroundColor: COLORS.success }]}>
              <Text style={styles.metricNumber}>1</Text>
              <Text style={styles.metricLabel}>Resueltos</Text>
              <Text style={styles.metricChange}>+8% vs mes anterior</Text>
            </View>
            <View style={[styles.metricCard, { backgroundColor: COLORS.warning }]}>
              <Text style={styles.metricNumber}>4</Text>
              <Text style={styles.metricLabel}>Pendientes</Text>
              <Text style={styles.metricChange}>-5% vs mes anterior</Text>
            </View>
            <View style={[styles.metricCard, { backgroundColor: COLORS.danger }]}>
              <Text style={styles.metricNumber}>1</Text>
              <Text style={styles.metricLabel}>Críticos</Text>
              <Text style={styles.metricChange}>Requiere atención</Text>
            </View>
          </View>
        </View>

        <View style={styles.rateCard}>
          <Icon name="check-circle" size={32} color={COLORS.success} />
          <Text style={styles.rateTitle}>Tasa de Resolución</Text>
          <Text style={styles.rateValue}>16.7%</Text>
          <Text style={styles.rateSubtitle}>Tickets resueltos del total</Text>
        </View>

        <View style={styles.exportCard}>
          <Text style={styles.exportTitle}>Exportar Reportes</Text>
          <TouchableOpacity style={styles.exportButton}>
            <Icon name="file-pdf" size={24} color={COLORS.danger} />
            <Text style={styles.exportText}>Exportar como PDF</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.exportButton}>
            <Icon name="file-excel" size={24} color={COLORS.success} />
            <Text style={styles.exportText}>Exportar como Excel</Text>
          </TouchableOpacity>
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
  content: { flex: 1, padding: SIZES.md },
  summaryCard: { backgroundColor: COLORS.white, borderRadius: SIZES.radiusMd, padding: SIZES.lg, marginBottom: SIZES.md },
  cardTitle: { fontSize: SIZES.fontLg, fontWeight: 'bold', color: COLORS.textPrimary },
  cardSubtitle: { fontSize: SIZES.fontSm, color: COLORS.textSecondary, marginBottom: SIZES.md },
  metricsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SIZES.md },
  metricCard: { width: '47%', padding: SIZES.md, borderRadius: SIZES.radiusSm },
  metricNumber: { fontSize: 32, fontWeight: 'bold', color: COLORS.white },
  metricLabel: { fontSize: SIZES.fontSm, color: COLORS.white, marginTop: 4 },
  metricChange: { fontSize: SIZES.fontXs, color: COLORS.white, marginTop: 4 },
  rateCard: { backgroundColor: COLORS.white, borderRadius: SIZES.radiusMd, padding: SIZES.lg, alignItems: 'center', marginBottom: SIZES.md },
  rateTitle: { fontSize: SIZES.fontMd, fontWeight: 'bold', color: COLORS.textPrimary, marginTop: SIZES.sm },
  rateValue: { fontSize: 48, fontWeight: 'bold', color: COLORS.primary, marginVertical: SIZES.sm },
  rateSubtitle: { fontSize: SIZES.fontSm, color: COLORS.textSecondary },
  exportCard: { backgroundColor: COLORS.white, borderRadius: SIZES.radiusMd, padding: SIZES.lg },
  exportTitle: { fontSize: SIZES.fontMd, fontWeight: 'bold', color: COLORS.textPrimary, marginBottom: SIZES.md },
  exportButton: { flexDirection: 'row', alignItems: 'center', padding: SIZES.md, backgroundColor: COLORS.lightGray, borderRadius: SIZES.radiusSm, marginBottom: SIZES.sm },
  exportText: { fontSize: SIZES.fontMd, color: COLORS.textPrimary, marginLeft: SIZES.md },
});
