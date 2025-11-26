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
import { getStatistics, getTickets } from '../services/dataService';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const { width } = Dimensions.get('window');

const DashboardScreen = ({ navigation }) => {
  const { user } = useAuth();
  const stats = getStatistics();
  const recentTickets = getTickets().slice(0, 3);

  const StatCard = ({ title, value, color, icon, onPress }) => (
    <TouchableOpacity
      style={[styles.statCard, { backgroundColor: color }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.statCardHeader}>
        <Ionicons name={icon} size={24} color={COLORS.textWhite} />
        <Text style={styles.statCardValue}>{value}</Text>
      </View>
      <Text style={styles.statCardTitle}>{title}</Text>
    </TouchableOpacity>
  );

  const TicketItem = ({ ticket }) => {
    const getPriorityColor = (priority) => {
      switch (priority) {
        case 'critical':
          return COLORS.critical;
        case 'high':
          return COLORS.danger;
        case 'medium':
          return COLORS.warning;
        default:
          return COLORS.success;
      }
    };

    const getStatusColor = (status) => {
      switch (status) {
        case 'open':
          return COLORS.primary;
        case 'inProgress':
          return COLORS.warning;
        case 'resolved':
          return COLORS.success;
        default:
          return COLORS.textSecondary;
      }
    };

    const getStatusText = (status) => {
      switch (status) {
        case 'open':
          return 'Abierto';
        case 'inProgress':
          return 'En Proceso';
        case 'resolved':
          return 'Resuelto';
        default:
          return 'Cerrado';
      }
    };

    const getPriorityText = (priority) => {
      switch (priority) {
        case 'critical':
          return 'Crítica';
        case 'high':
          return 'Alta';
        case 'medium':
          return 'Media';
        default:
          return 'Baja';
      }
    };

    return (
      <TouchableOpacity
        style={styles.ticketItem}
        onPress={() => navigation.navigate('TicketDetail', { ticket })}
      >
        <View style={styles.ticketHeader}>
          <View
            style={[
              styles.priorityBadge,
              { backgroundColor: getPriorityColor(ticket.priority) + '20' },
            ]}
          >
            <Text
              style={[
                styles.priorityText,
                { color: getPriorityColor(ticket.priority) },
              ]}
            >
              {getPriorityText(ticket.priority)}
            </Text>
          </View>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: getStatusColor(ticket.status) + '20' },
            ]}
          >
            <Text
              style={[
                styles.statusText,
                { color: getStatusColor(ticket.status) },
              ]}
            >
              {getStatusText(ticket.status)}
            </Text>
          </View>
        </View>

        <Text style={styles.ticketTitle} numberOfLines={2}>
          {ticket.title}
        </Text>
        <Text style={styles.ticketDescription} numberOfLines={2}>
          {ticket.description}
        </Text>

        <View style={styles.ticketFooter}>
          <View style={styles.ticketInfo}>
            <Ionicons
              name="folder-outline"
              size={14}
              color={COLORS.textSecondary}
            />
            <Text style={styles.ticketInfoText}>{ticket.department}</Text>
          </View>
          <View style={styles.ticketInfo}>
            <Ionicons
              name="time-outline"
              size={14}
              color={COLORS.textSecondary}
            />
            <Text style={styles.ticketInfoText}>
              Hace {Math.floor((Date.now() - new Date(ticket.createdAt)) / 3600000)}h
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hola, {user?.name?.split(' ')[0]}!</Text>
          <Text style={styles.headerSubtitle}>Panel de Control</Text>
        </View>
        <TouchableOpacity
          style={styles.notificationButton}
          onPress={() => {}}
        >
          <Ionicons name="notifications-outline" size={24} color={COLORS.textPrimary} />
          <View style={styles.notificationBadge}>
            <Text style={styles.notificationBadgeText}>3</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        <StatCard
          title="Tickets Abiertos"
          value={stats.openTickets}
          color={COLORS.primary}
          icon="ticket-outline"
          onPress={() => navigation.navigate('Tickets', { filter: 'open' })}
        />
        <StatCard
          title="En Proceso"
          value={stats.inProgressTickets}
          color={COLORS.warning}
          icon="hourglass-outline"
          onPress={() => navigation.navigate('Tickets', { filter: 'inProgress' })}
        />
        <StatCard
          title="Críticos"
          value={stats.criticalTickets}
          color={COLORS.danger}
          icon="alert-circle-outline"
          onPress={() => navigation.navigate('Tickets', { filter: 'critical' })}
        />
        <StatCard
          title="Resueltos Hoy"
          value={stats.resolvedTickets}
          color={COLORS.success}
          icon="checkmark-circle-outline"
          onPress={() => navigation.navigate('Tickets', { filter: 'resolved' })}
        />
      </View>

      {/* Recent Tickets */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Tickets Recientes</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Tickets')}>
            <Text style={styles.seeAllButton}>Ver todos</Text>
          </TouchableOpacity>
        </View>

        {recentTickets.map((ticket) => (
          <TicketItem key={ticket.id} ticket={ticket} />
        ))}
      </View>

      {/* Quick Actions - Solo para ciertos roles */}
      {(user?.role === 'admin' || user?.role === 'tecnico') && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Acciones Rápidas</Text>
          <View style={styles.quickActionsGrid}>
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => navigation.navigate('Technicians')}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: COLORS.success + '20' }]}>
                <Ionicons name="people-outline" size={24} color={COLORS.success} />
              </View>
              <Text style={styles.quickActionText}>Técnicos</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => navigation.navigate('Reports')}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: COLORS.info + '20' }]}>
                <Ionicons name="bar-chart-outline" size={24} color={COLORS.info} />
              </View>
              <Text style={styles.quickActionText}>Reportes</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => navigation.navigate('SLA')}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: COLORS.warning + '20' }]}>
                <Ionicons name="time-outline" size={24} color={COLORS.warning} />
              </View>
              <Text style={styles.quickActionText}>SLA</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => navigation.navigate('Settings')}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: COLORS.textSecondary + '20' }]}>
                <Ionicons name="settings-outline" size={24} color={COLORS.textSecondary} />
              </View>
              <Text style={styles.quickActionText}>Configuración</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SIZES.padding,
    paddingTop: 16,
  },
  greeting: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  headerSubtitle: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.cardBackground,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.small,
  },
  notificationBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: COLORS.danger,
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationBadgeText: {
    color: COLORS.textWhite,
    fontSize: 10,
    fontWeight: 'bold',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: SIZES.paddingSmall,
  },
  statCard: {
    width: (width - 48) / 2,
    margin: SIZES.paddingSmall,
    padding: SIZES.padding,
    borderRadius: SIZES.radiusLarge,
    ...SHADOWS.medium,
  },
  statCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statCardValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.textWhite,
  },
  statCardTitle: {
    fontSize: SIZES.small,
    color: COLORS.textWhite,
    fontWeight: '600',
  },
  section: {
    padding: SIZES.padding,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: SIZES.h4,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  seeAllButton: {
    fontSize: SIZES.small,
    color: COLORS.primary,
    fontWeight: '600',
  },
  ticketItem: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    marginBottom: 12,
    ...SHADOWS.small,
  },
  ticketHeader: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  priorityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
  },
  priorityText: {
    fontSize: SIZES.tiny,
    fontWeight: 'bold',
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
  ticketTitle: {
    fontSize: SIZES.body,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  ticketDescription: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginBottom: 12,
    lineHeight: 20,
  },
  ticketFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  ticketInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ticketInfoText: {
    fontSize: SIZES.tiny,
    color: COLORS.textSecondary,
    marginLeft: 4,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
  },
  quickActionCard: {
    width: (width - 48) / 2,
    backgroundColor: COLORS.cardBackground,
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    margin: 4,
    alignItems: 'center',
    ...SHADOWS.small,
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  quickActionText: {
    fontSize: SIZES.small,
    color: COLORS.textPrimary,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default DashboardScreen;
