import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getTickets } from '../services/dataService';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const TicketsScreen = ({ navigation, route }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState(route?.params?.filter || 'all');
  const [selectedPriority, setSelectedPriority] = useState('all');

  const getFilteredTickets = () => {
    let filters = {};
    
    if (selectedStatus !== 'all') {
      filters.status = selectedStatus;
    }
    
    if (selectedPriority !== 'all') {
      filters.priority = selectedPriority;
    }
    
    if (searchQuery) {
      filters.search = searchQuery;
    }
    
    return getTickets(filters);
  };

  const tickets = getFilteredTickets();

  const statusCounts = {
    open: getTickets({ status: 'open' }).length,
    urgent: getTickets({ priority: 'critical' }).length,
    resolved: getTickets({ status: 'resolved' }).length,
  };

  const StatCard = ({ label, value, status }) => (
    <TouchableOpacity
      style={styles.statCard}
      onPress={() => setSelectedStatus(status)}
    >
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </TouchableOpacity>
  );

  const FilterChip = ({ label, value, selected, onPress }) => (
    <TouchableOpacity
      style={[styles.filterChip, selected && styles.filterChipSelected]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.filterChipText,
          selected && styles.filterChipTextSelected,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  const TicketCard = ({ ticket }) => {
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
        style={styles.ticketCard}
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

        <View style={styles.ticketMeta}>
          <View style={styles.metaItem}>
            <Ionicons name="time-outline" size={14} color={COLORS.textSecondary} />
            <Text style={styles.metaText}>
              Hace {Math.floor((Date.now() - new Date(ticket.createdAt)) / 3600000)}h
            </Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="person-outline" size={14} color={COLORS.textSecondary} />
            <Text style={styles.metaText}>{ticket.assignedTo}</Text>
          </View>
        </View>

        <View style={styles.ticketFooter}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{ticket.category}</Text>
          </View>
          <View style={styles.departmentBadge}>
            <Text style={styles.departmentText}>{ticket.department}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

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
          <Text style={styles.headerTitle}>Gestión de Tickets</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('CreateTicket')}
            style={styles.addButton}
          >
            <Ionicons name="add" size={24} color={COLORS.textWhite} />
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={COLORS.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar tickets..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color={COLORS.textSecondary} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <StatCard label="Abiertos" value={statusCounts.open} status="open" />
        <StatCard label="Urgentes" value={statusCounts.urgent} status="urgent" />
        <StatCard label="Resueltos" value={statusCounts.resolved} status="resolved" />
      </View>

      {/* Filters */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filtersContainer}
        contentContainerStyle={styles.filtersContent}
      >
        <FilterChip
          label="Todos"
          value="all"
          selected={selectedStatus === 'all'}
          onPress={() => setSelectedStatus('all')}
        />
        <FilterChip
          label="Abiertos"
          value="open"
          selected={selectedStatus === 'open'}
          onPress={() => setSelectedStatus('open')}
        />
        <FilterChip
          label="En Proceso"
          value="inProgress"
          selected={selectedStatus === 'inProgress'}
          onPress={() => setSelectedStatus('inProgress')}
        />
        <FilterChip
          label="Resueltos"
          value="resolved"
          selected={selectedStatus === 'resolved'}
          onPress={() => setSelectedStatus('resolved')}
        />
      </ScrollView>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.priorityFiltersContainer}
        contentContainerStyle={styles.filtersContent}
      >
        <FilterChip
          label="Todas las prioridades"
          value="all"
          selected={selectedPriority === 'all'}
          onPress={() => setSelectedPriority('all')}
        />
        <FilterChip
          label="Crítica"
          value="critical"
          selected={selectedPriority === 'critical'}
          onPress={() => setSelectedPriority('critical')}
        />
        <FilterChip
          label="Alta"
          value="high"
          selected={selectedPriority === 'high'}
          onPress={() => setSelectedPriority('high')}
        />
        <FilterChip
          label="Media"
          value="medium"
          selected={selectedPriority === 'medium'}
          onPress={() => setSelectedPriority('medium')}
        />
      </ScrollView>

      {/* Tickets List */}
      <ScrollView style={styles.ticketsList} showsVerticalScrollIndicator={false}>
        {tickets.length > 0 ? (
          tickets.map((ticket) => <TicketCard key={ticket.id} ticket={ticket} />)
        ) : (
          <View style={styles.emptyState}>
            <Ionicons name="ticket-outline" size={64} color={COLORS.textLight} />
            <Text style={styles.emptyStateText}>No se encontraron tickets</Text>
            <Text style={styles.emptyStateSubtext}>
              Intenta ajustar los filtros de búsqueda
            </Text>
          </View>
        )}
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
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.medium,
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
  statsContainer: {
    flexDirection: 'row',
    padding: SIZES.padding,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.cardBackground,
    borderRadius: SIZES.radius,
    padding: 12,
    marginHorizontal: 4,
    alignItems: 'center',
    ...SHADOWS.small,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: SIZES.tiny,
    color: COLORS.textSecondary,
  },
  filtersContainer: {
    paddingLeft: SIZES.padding,
    marginBottom: 8,
  },
  priorityFiltersContainer: {
    paddingLeft: SIZES.padding,
  },
  filtersContent: {
    paddingRight: SIZES.padding,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: COLORS.cardBackground,
    marginRight: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterChipSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterChipText: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  filterChipTextSelected: {
    color: COLORS.textWhite,
  },
  ticketsList: {
    flex: 1,
    padding: SIZES.padding,
  },
  ticketCard: {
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
  ticketMeta: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  metaText: {
    fontSize: SIZES.tiny,
    color: COLORS.textSecondary,
    marginLeft: 4,
  },
  ticketFooter: {
    flexDirection: 'row',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
  categoryBadge: {
    backgroundColor: COLORS.lightBlue,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginRight: 8,
  },
  categoryText: {
    fontSize: SIZES.tiny,
    color: COLORS.primary,
    fontWeight: '600',
  },
  departmentBadge: {
    backgroundColor: COLORS.borderLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  departmentText: {
    fontSize: SIZES.tiny,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: SIZES.h4,
    fontWeight: 'bold',
    color: COLORS.textSecondary,
    marginTop: 16,
  },
  emptyStateSubtext: {
    fontSize: SIZES.small,
    color: COLORS.textLight,
    marginTop: 8,
    textAlign: 'center',
  },
});

export default TicketsScreen;
