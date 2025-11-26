import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';
import {
  getTicketById,
  updateTicket,
  deleteTicket,
  addCommentToTicket,
  getTechnicians,
} from '../services/dataService';

const TicketDetailScreen = ({ navigation, route }) => {
  const { user, isAdmin, isTechnician } = useAuth();
  const { ticket: initialTicket } = route.params || {};
  const [ticket, setTicket] = useState(initialTicket);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(ticket?.title || '');
  const [editDescription, setEditDescription] = useState(ticket?.description || '');
  const [editPriority, setEditPriority] = useState(ticket?.priority || 'medium');
  const [editStatus, setEditStatus] = useState(ticket?.status || 'open');
  const [commentText, setCommentText] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [technicians, setTechnicians] = useState([]);
  const [showAssignModal, setShowAssignModal] = useState(false);

  useEffect(() => {
    if (ticket?.id) {
      const updatedTicket = getTicketById(ticket.id);
      if (updatedTicket) {
        setTicket(updatedTicket);
        setEditTitle(updatedTicket.title);
        setEditDescription(updatedTicket.description);
        setEditPriority(updatedTicket.priority);
        setEditStatus(updatedTicket.status);
      }
    }
    setTechnicians(getTechnicians());
  }, [ticket?.id]);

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
      case 'closed':
        return COLORS.textSecondary;
      default:
        return COLORS.textSecondary;
    }
  };

  const getStatusText = (status) => {
    const statusMap = {
      open: 'Abierto',
      inProgress: 'En Proceso',
      pending: 'Pendiente',
      resolved: 'Resuelto',
      closed: 'Cerrado',
    };
    return statusMap[status] || status;
  };

  const getPriorityText = (priority) => {
    const priorityMap = {
      critical: 'Crítica',
      high: 'Alta',
      medium: 'Media',
      low: 'Baja',
    };
    return priorityMap[priority] || priority;
  };

  const handleSave = () => {
    if (!editTitle.trim() || !editDescription.trim()) {
      Alert.alert('Error', 'Todos los campos son obligatorios');
      return;
    }

    const updated = updateTicket(ticket.id, {
      title: editTitle.trim(),
      description: editDescription.trim(),
      priority: editPriority,
      status: editStatus,
    });

    if (updated.success) {
      setTicket(updated.ticket);
      setIsEditing(false);
      Alert.alert('Éxito', 'Ticket actualizado correctamente');
    } else {
      Alert.alert('Error', updated.error || 'No se pudo actualizar el ticket');
    }
  };

  const handleDelete = () => {
    const result = deleteTicket(ticket.id);
    if (result.success) {
      Alert.alert('Éxito', 'Ticket eliminado', [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]);
    } else {
      Alert.alert('Error', result.error || 'No se pudo eliminar el ticket');
    }
    setShowDeleteModal(false);
  };

  const handleAddComment = () => {
    if (!commentText.trim()) {
      Alert.alert('Error', 'El comentario no puede estar vacío');
      return;
    }

    const result = addCommentToTicket(ticket.id, {
      author: user?.name || 'Usuario',
      text: commentText.trim(),
    });

    if (result.success) {
      setTicket(result.ticket);
      setCommentText('');
      Alert.alert('Éxito', 'Comentario agregado');
    } else {
      Alert.alert('Error', result.error || 'No se pudo agregar el comentario');
    }
  };

  const handleAssignTechnician = (technicianId) => {
    const result = updateTicket(ticket.id, {
      assignedToId: technicianId,
      assignedTo: technicians.find(t => t.id === technicianId)?.name || 'Sin asignar',
    });

    if (result.success) {
      setTicket(result.ticket);
      setShowAssignModal(false);
      Alert.alert('Éxito', 'Técnico asignado correctamente');
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (!ticket) {
    return (
      <View style={styles.container}>
        <Text>Ticket no encontrado</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detalle del Ticket</Text>
        <View style={styles.headerActions}>
          {(isAdmin || isTechnician) && (
            <>
              {!isEditing ? (
                <TouchableOpacity
                  onPress={() => setIsEditing(true)}
                  style={styles.iconButton}
                >
                  <Ionicons name="create-outline" size={24} color={COLORS.primary} />
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  onPress={handleSave}
                  style={styles.iconButton}
                >
                  <Ionicons name="checkmark" size={24} color={COLORS.success} />
                </TouchableOpacity>
              )}
              {isAdmin && (
                <TouchableOpacity
                  onPress={() => setShowDeleteModal(true)}
                  style={styles.iconButton}
                >
                  <Ionicons name="trash-outline" size={24} color={COLORS.danger} />
                </TouchableOpacity>
              )}
            </>
          )}
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* ID y Estado */}
        <View style={styles.badgeRow}>
          <View
            style={[
              styles.badge,
              { backgroundColor: getPriorityColor(ticket.priority) + '20' },
            ]}
          >
            <Text
              style={[styles.badgeText, { color: getPriorityColor(ticket.priority) }]}
            >
              {ticket.id}
            </Text>
          </View>
          <View
            style={[
              styles.badge,
              { backgroundColor: getStatusColor(ticket.status) + '20' },
            ]}
          >
            <Text
              style={[styles.badgeText, { color: getStatusColor(ticket.status) }]}
            >
              {getStatusText(ticket.status)}
            </Text>
          </View>
          <View
            style={[
              styles.badge,
              { backgroundColor: getPriorityColor(ticket.priority) + '20' },
            ]}
          >
            <Text
              style={[styles.badgeText, { color: getPriorityColor(ticket.priority) }]}
            >
              {getPriorityText(ticket.priority)}
            </Text>
          </View>
        </View>

        {/* Título */}
        <View style={styles.section}>
          <Text style={styles.label}>Título</Text>
          {isEditing ? (
            <TextInput
              style={styles.input}
              value={editTitle}
              onChangeText={setEditTitle}
            />
          ) : (
            <Text style={styles.value}>{ticket.title}</Text>
          )}
        </View>

        {/* Descripción */}
        <View style={styles.section}>
          <Text style={styles.label}>Descripción</Text>
          {isEditing ? (
            <TextInput
              style={[styles.input, styles.textArea]}
              value={editDescription}
              onChangeText={setEditDescription}
              multiline
              numberOfLines={6}
              textAlignVertical="top"
            />
          ) : (
            <Text style={styles.value}>{ticket.description}</Text>
          )}
        </View>

        {/* Información */}
        <View style={styles.infoGrid}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Categoría</Text>
            <Text style={styles.infoValue}>{ticket.category}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Departamento</Text>
            <Text style={styles.infoValue}>{ticket.department}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Creado por</Text>
            <Text style={styles.infoValue}>{ticket.createdBy}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Fecha de creación</Text>
            <Text style={styles.infoValue}>{formatDate(ticket.createdAt)}</Text>
          </View>
        </View>

        {/* Asignación */}
        {(isAdmin || isTechnician) && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.label}>Técnico Asignado</Text>
              <TouchableOpacity
                onPress={() => setShowAssignModal(true)}
                style={styles.assignButton}
              >
                <Ionicons name="person-add-outline" size={20} color={COLORS.primary} />
                <Text style={styles.assignButtonText}>Asignar</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.value}>
              {ticket.assignedTo || 'Sin asignar'}
            </Text>
          </View>
        )}

        {/* Estado y Prioridad (solo para técnicos/admin) */}
        {(isAdmin || isTechnician) && isEditing && (
          <View style={styles.section}>
            <Text style={styles.label}>Estado</Text>
            <View style={styles.optionsRow}>
              {['open', 'inProgress', 'resolved', 'closed'].map((status) => (
                <TouchableOpacity
                  key={status}
                  style={[
                    styles.statusButton,
                    editStatus === status && {
                      backgroundColor: getStatusColor(status),
                    },
                  ]}
                  onPress={() => setEditStatus(status)}
                >
                  <Text
                    style={[
                      styles.statusButtonText,
                      editStatus === status && { color: COLORS.textWhite },
                    ]}
                  >
                    {getStatusText(status)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={[styles.label, { marginTop: SIZES.padding }]}>Prioridad</Text>
            <View style={styles.optionsRow}>
              {['low', 'medium', 'high', 'critical'].map((pri) => (
                <TouchableOpacity
                  key={pri}
                  style={[
                    styles.priorityButton,
                    editPriority === pri && {
                      backgroundColor: getPriorityColor(pri),
                    },
                  ]}
                  onPress={() => setEditPriority(pri)}
                >
                  <Text
                    style={[
                      styles.priorityButtonText,
                      editPriority === pri && { color: COLORS.textWhite },
                    ]}
                  >
                    {getPriorityText(pri)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Comentarios */}
        <View style={styles.section}>
          <Text style={styles.label}>Comentarios ({ticket.comments?.length || 0})</Text>

          {/* Lista de comentarios */}
          {ticket.comments && ticket.comments.length > 0 && (
            <View style={styles.commentsList}>
              {ticket.comments.map((comment) => (
                <View key={comment.id} style={styles.commentItem}>
                  <View style={styles.commentHeader}>
                    <Text style={styles.commentAuthor}>{comment.author}</Text>
                    <Text style={styles.commentDate}>
                      {formatDate(comment.timestamp)}
                    </Text>
                  </View>
                  <Text style={styles.commentText}>{comment.text}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Input de comentario */}
          <View style={styles.commentInputContainer}>
            <TextInput
              style={styles.commentInput}
              placeholder="Escribe un comentario..."
              value={commentText}
              onChangeText={setCommentText}
              multiline
            />
            <TouchableOpacity
              style={styles.commentSendButton}
              onPress={handleAddComment}
            >
              <Ionicons name="send" size={20} color={COLORS.textWhite} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Adjuntos */}
        {ticket.attachments && ticket.attachments.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.label}>Archivos Adjuntos</Text>
            {ticket.attachments.map((att, index) => (
              <View key={index} style={styles.attachmentItem}>
                <Ionicons name="document-text" size={20} color={COLORS.primary} />
                <Text style={styles.attachmentName}>{att.name}</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Modal de confirmación de eliminación */}
      <Modal
        visible={showDeleteModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowDeleteModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>¿Eliminar ticket?</Text>
            <Text style={styles.modalText}>
              Esta acción no se puede deshacer. ¿Estás seguro?
            </Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalButtonCancel]}
                onPress={() => setShowDeleteModal(false)}
              >
                <Text style={styles.modalButtonTextCancel}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalButtonDelete]}
                onPress={handleDelete}
              >
                <Text style={styles.modalButtonTextDelete}>Eliminar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Modal de asignación de técnico */}
      <Modal
        visible={showAssignModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowAssignModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Asignar Técnico</Text>
              <TouchableOpacity onPress={() => setShowAssignModal(false)}>
                <Ionicons name="close" size={24} color={COLORS.textSecondary} />
              </TouchableOpacity>
            </View>
            <ScrollView>
              {technicians.map((tech) => (
                <TouchableOpacity
                  key={tech.id}
                  style={styles.technicianItem}
                  onPress={() => handleAssignTechnician(tech.id)}
                >
                  <Text style={styles.technicianName}>{tech.name}</Text>
                  <Text style={styles.technicianSpecialty}>{tech.specialty}</Text>
                  {ticket.assignedToId === tech.id && (
                    <Ionicons name="checkmark-circle" size={24} color={COLORS.success} />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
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
  headerTitle: {
    fontSize: SIZES.h3,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  headerActions: {
    flexDirection: 'row',
    gap: SIZES.paddingSmall,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.lightBlue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    padding: SIZES.padding,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SIZES.paddingSmall,
    marginBottom: SIZES.padding,
  },
  badge: {
    paddingHorizontal: SIZES.padding,
    paddingVertical: SIZES.paddingSmall,
    borderRadius: SIZES.radius,
  },
  badgeText: {
    fontSize: SIZES.small,
    fontWeight: 'bold',
  },
  section: {
    marginBottom: SIZES.paddingLarge,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.paddingSmall,
  },
  label: {
    fontSize: SIZES.body,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SIZES.paddingSmall,
  },
  value: {
    fontSize: SIZES.body,
    color: COLORS.textSecondary,
    lineHeight: 24,
  },
  input: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    fontSize: SIZES.body,
    color: COLORS.textPrimary,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  textArea: {
    height: 120,
    paddingTop: SIZES.padding,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SIZES.padding,
    marginBottom: SIZES.padding,
  },
  infoItem: {
    width: '48%',
    backgroundColor: COLORS.cardBackground,
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    ...SHADOWS.small,
  },
  infoLabel: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: SIZES.body,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  assignButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.lightBlue,
    paddingHorizontal: SIZES.padding,
    paddingVertical: SIZES.paddingSmall,
    borderRadius: SIZES.radius,
  },
  assignButtonText: {
    fontSize: SIZES.small,
    color: COLORS.primary,
    fontWeight: '600',
    marginLeft: 4,
  },
  optionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SIZES.paddingSmall,
  },
  statusButton: {
    flex: 1,
    minWidth: '45%',
    padding: SIZES.paddingSmall,
    borderRadius: SIZES.radius,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.cardBackground,
    alignItems: 'center',
  },
  statusButtonText: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  priorityButton: {
    flex: 1,
    minWidth: '45%',
    padding: SIZES.paddingSmall,
    borderRadius: SIZES.radius,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.cardBackground,
    alignItems: 'center',
  },
  priorityButtonText: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  commentsList: {
    marginBottom: SIZES.padding,
  },
  commentItem: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    marginBottom: SIZES.paddingSmall,
    ...SHADOWS.small,
  },
  commentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SIZES.paddingSmall,
  },
  commentAuthor: {
    fontSize: SIZES.body,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  commentDate: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
  },
  commentText: {
    fontSize: SIZES.body,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  commentInputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: COLORS.cardBackground,
    borderRadius: SIZES.radius,
    padding: SIZES.paddingSmall,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  commentInput: {
    flex: 1,
    fontSize: SIZES.body,
    color: COLORS.textPrimary,
    maxHeight: 100,
  },
  commentSendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: SIZES.paddingSmall,
  },
  attachmentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBackground,
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    marginBottom: SIZES.paddingSmall,
    ...SHADOWS.small,
  },
  attachmentName: {
    fontSize: SIZES.body,
    color: COLORS.textPrimary,
    marginLeft: SIZES.paddingSmall,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: SIZES.radiusLarge,
    padding: SIZES.paddingLarge,
    width: '90%',
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.padding,
  },
  modalTitle: {
    fontSize: SIZES.h3,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  modalText: {
    fontSize: SIZES.body,
    color: COLORS.textSecondary,
    marginBottom: SIZES.paddingLarge,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: SIZES.padding,
  },
  modalButton: {
    flex: 1,
    padding: SIZES.padding,
    borderRadius: SIZES.radius,
    alignItems: 'center',
  },
  modalButtonCancel: {
    backgroundColor: COLORS.borderLight,
  },
  modalButtonDelete: {
    backgroundColor: COLORS.danger,
  },
  modalButtonTextCancel: {
    fontSize: SIZES.body,
    color: COLORS.textPrimary,
    fontWeight: '600',
  },
  modalButtonTextDelete: {
    fontSize: SIZES.body,
    color: COLORS.textWhite,
    fontWeight: '600',
  },
  technicianItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SIZES.padding,
    backgroundColor: COLORS.lightBlue,
    borderRadius: SIZES.radius,
    marginBottom: SIZES.paddingSmall,
  },
  technicianName: {
    fontSize: SIZES.body,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  technicianSpecialty: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginLeft: SIZES.paddingSmall,
  },
});

export default TicketDetailScreen;

