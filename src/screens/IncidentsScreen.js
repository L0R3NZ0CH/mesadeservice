import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { mockIncidents } from '../services/dataService';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const IncidentsScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');

  // Stats
  const activeIncidents = 1;
  const resolvedIncidents = 2;

  const MetricCard = ({ label, value, unit }) => (
    <View style={styles.metricCard}>
      <Text style={styles.metricLabel}>{label}</Text>
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricUnit}>{unit}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Gestión de Incidencias</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={COLORS.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar incidencias..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Status Cards */}
        <View style={styles.statusCards}>
          <View style={[styles.statusCard, { backgroundColor: '#FF6B35' }]}>
            <Ionicons name="alert-circle-outline" size={24} color={COLORS.textWhite} />
            <Text style={styles.statusCardValue}>{activeIncidents}</Text>
            <Text style={styles.statusCardLabel}>Incidencias Activas</Text>
          </View>

          <View style={[styles.statusCard, { backgroundColor: COLORS.success }]}>
            <Ionicons name="checkmark-circle-outline" size={24} color={COLORS.textWhite} />
            <Text style={styles.statusCardValue}>{resolvedIncidents}</Text>
            <Text style={styles.statusCardLabel}>Resueltas</Text>
          </View>
        </View>

        {/* Performance Metrics */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="pulse-outline" size={20} color={COLORS.textPrimary} />
            <Text style={styles.sectionTitle}>Métricas de Rendimiento</Text>
          </View>

          <View style={styles.metricsGrid}>
            <MetricCard label="Tiempo Promedio de Respuesta" value="7.6" unit="min" />
            <MetricCard label="Tiempo Promedio de Resolución" value="2.9" unit="hrs" />
            <MetricCard label="Usuarios Afectados (Total)" value="85" unit="usuarios" />
            <MetricCard label="Tasa de Resolución" value="85.2" unit="%" />
          </View>
        </View>

        {/* All Incidents */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Todas las Incidencias</Text>
          
          {mockIncidents.map((incident) => (
            <View key={incident.id} style={styles.incidentCard}>
              <View style={styles.incidentHeader}>
                <View
                  style={[
                    styles.incidentBadge,
                    { backgroundColor: incident.type === 'critical' ? COLORS.critical : '#FF6B35' },
                  ]}
                >
                  <Text style={styles.incidentId}>{incident.id}</Text>
                </View>
                <View
                  style={[
                    styles.statusBadge,
                    {
                      backgroundColor:
                        incident.status === 'resolved'
                          ? COLORS.success + '20'
                          : COLORS.danger + '20',
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      {
                        color: incident.status === 'resolved' ? COLORS.success : COLORS.danger,
                      },
                    ]}
                  >
                    {incident.status === 'resolved' ? 'Crítica' : 'Resuelta'}
                  </Text>
                </View>
              </View>

              <Text style={styles.incidentTitle}>{incident.title}</Text>
              <Text style={styles.incidentDescription}>{incident.description}</Text>

              <View style={styles.incidentStats}>
                <View style={styles.statItem}>
                  <Ionicons name="people-outline" size={16} color={COLORS.textSecondary} />
                  <Text style={styles.statText}>{incident.affectedUsers} afectados</Text>
                </View>
                <View style={styles.statItem}>
                  <Ionicons name="time-outline" size={16} color={COLORS.textSecondary} />
                  <Text style={styles.statText}>Respuesta: {incident.responseTime}</Text>
                </View>
              </View>

              <View style={styles.incidentFooter}>
                <View style={styles.slaIndicator}>
                  <Ionicons
                    name={
                      incident.slaStatus === 'met'
                        ? 'checkmark-circle'
                        : 'alert-circle'
                    }
                    size={16}
                    color={incident.slaStatus === 'met' ? COLORS.success : COLORS.danger}
                  />
                  <Text
                    style={[
                      styles.slaText,
                      {
                        color:
                          incident.slaStatus === 'met' ? COLORS.success : COLORS.danger,
                      },
                    ]}
                  >
                    SLA {incident.slaStatus === 'met' ? 'Cumplido' : 'Incumplido'}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.cardBackground,
    paddingTop: 16,
    paddingBottom: 12,
    ...SHADOWS.small,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.padding,
    marginBottom: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.lightBlue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: SIZES.h3,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.lightBlue,
    borderRadius: SIZES.radius,
    paddingHorizontal: 12,
    marginHorizontal: SIZES.padding,
    height: 44,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: SIZES.body,
    color: COLORS.textPrimary,
  },
  content: {
    flex: 1,
  },
  statusCards: {
    flexDirection: 'row',
    padding: SIZES.padding,
  },
  statusCard: {
    flex: 1,
    borderRadius: SIZES.radiusLarge,
    padding: SIZES.padding,
    marginHorizontal: 4,
    ...SHADOWS.medium,
  },
  statusCardValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.textWhite,
    marginVertical: 8,
  },
  statusCardLabel: {
    fontSize: SIZES.small,
    color: COLORS.textWhite,
    fontWeight: '600',
  },
  section: {
    padding: SIZES.padding,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: SIZES.h4,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginLeft: 8,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -4,
  },
  metricCard: {
    width: '48%',
    backgroundColor: COLORS.cardBackground,
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    margin: 4,
    ...SHADOWS.small,
  },
  metricLabel: {
    fontSize: SIZES.tiny,
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  metricValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  metricUnit: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
  },
  incidentCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    marginBottom: 12,
    ...SHADOWS.small,
  },
  incidentHeader: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  incidentBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
  },
  incidentId: {
    fontSize: SIZES.tiny,
    fontWeight: 'bold',
    color: COLORS.textWhite,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: SIZES.tiny,
    fontWeight: 'bold',
  },
  incidentTitle: {
    fontSize: SIZES.body,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  incidentDescription: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginBottom: 12,
    lineHeight: 20,
  },
  incidentStats: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  statText: {
    fontSize: SIZES.tiny,
    color: COLORS.textSecondary,
    marginLeft: 4,
  },
  incidentFooter: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
  slaIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  slaText: {
    fontSize: SIZES.small,
    fontWeight: '600',
    marginLeft: 6,
  },
});

export default IncidentsScreen;
