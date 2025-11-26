import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';

export default function FeedbackScreen({ navigation }) {
  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Icon key={index} name={index < rating ? 'star' : 'star-outline'} size={16} color={COLORS.warning} />
    ));
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>Retroalimentación</Text>
          <Text style={styles.headerSubtitle}>Evaluación de servicio</Text>
        </View>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.metricsCard}>
        <Icon name="trophy" size={32} color={COLORS.warning} />
        <Text style={styles.metricsTitle}>Métricas de Satisfacción</Text>
        
        <View style={styles.metricsRow}>
          <View style={[styles.metricBox, { backgroundColor: COLORS.warning }]}>
            <Text style={styles.metricValue}>4.8</Text>
            <Text style={styles.metricLabel}>Calificación Promedio</Text>
          </View>
          <View style={[styles.metricBox, { backgroundColor: COLORS.success }]}>
            <Text style={styles.metricValue}>75%</Text>
            <Text style={styles.metricLabel}>Satisfacción</Text>
          </View>
        </View>

        <View style={styles.ratingsBreakdown}>
          {[5, 4, 3, 2, 1].map(stars => (
            <View key={stars} style={styles.ratingRow}>
              <Text style={styles.ratingLabel}>{stars} {renderStars(stars)}</Text>
              <View style={styles.ratingBar}>
                <View style={[styles.ratingFill, { width: stars === 5 ? '75%' : stars === 4 ? '25%' : '0%', backgroundColor: COLORS.warning }]} />
              </View>
              <Text style={styles.ratingCount}>{stars === 5 ? '3' : stars === 4 ? '1' : '0'}</Text>
            </View>
          ))}
        </View>
      </View>

      <Text style={styles.sectionTitle}>Retroalimentación Reciente</Text>
      <Text style={styles.sectionSubtitle}>Últimas evaluaciones de usuarios</Text>

      <ScrollView style={styles.feedbackList}>
        <View style={styles.feedbackCard}>
          <View style={styles.feedbackHeader}>
            <Text style={styles.ticketId}>TKT-001</Text>
            <View style={styles.starsRow}>{renderStars(5)}</View>
          </View>
          <Text style={styles.feedbackText}>Excelente servicio, muy rápido</Text>
          <Text style={styles.feedbackTech}>Técnico: Juan Técnico</Text>
          <Text style={styles.feedbackDate}>20 Ene 2024, 3:30 PM</Text>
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
  metricsCard: { backgroundColor: COLORS.white, margin: SIZES.md, padding: SIZES.lg, borderRadius: SIZES.radiusMd },
  metricsTitle: { fontSize: SIZES.fontMd, fontWeight: 'bold', color: COLORS.textPrimary, marginTop: SIZES.sm, marginBottom: SIZES.md },
  metricsRow: { flexDirection: 'row', gap: SIZES.md, marginBottom: SIZES.lg },
  metricBox: { flex: 1, padding: SIZES.lg, borderRadius: SIZES.radiusSm, alignItems: 'center' },
  metricValue: { fontSize: 32, fontWeight: 'bold', color: COLORS.white },
  metricLabel: { fontSize: SIZES.fontSm, color: COLORS.white, marginTop: 4, textAlign: 'center' },
  ratingsBreakdown: { marginTop: SIZES.md },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginBottom: SIZES.sm },
  ratingLabel: { width: 60, fontSize: SIZES.fontXs },
  ratingBar: { flex: 1, height: 8, backgroundColor: COLORS.lightGray, borderRadius: 4, marginHorizontal: SIZES.sm },
  ratingFill: { height: '100%', borderRadius: 4 },
  ratingCount: { width: 30, fontSize: SIZES.fontXs, textAlign: 'right' },
  sectionTitle: { fontSize: SIZES.fontMd, fontWeight: 'bold', color: COLORS.textPrimary, paddingHorizontal: SIZES.md },
  sectionSubtitle: { fontSize: SIZES.fontSm, color: COLORS.textSecondary, paddingHorizontal: SIZES.md, marginBottom: SIZES.sm },
  feedbackList: { flex: 1, padding: SIZES.md },
  feedbackCard: { backgroundColor: COLORS.white, borderRadius: SIZES.radiusMd, padding: SIZES.md, marginBottom: SIZES.md },
  feedbackHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: SIZES.sm },
  ticketId: { fontSize: SIZES.fontSm, fontWeight: 'bold', color: COLORS.primary },
  starsRow: { flexDirection: 'row' },
  feedbackText: { fontSize: SIZES.fontMd, color: COLORS.textPrimary, marginBottom: SIZES.sm },
  feedbackTech: { fontSize: SIZES.fontSm, color: COLORS.textSecondary },
  feedbackDate: { fontSize: SIZES.fontXs, color: COLORS.textLight, marginTop: 4 },
});
