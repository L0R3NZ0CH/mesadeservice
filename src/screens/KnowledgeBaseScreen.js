import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';
import { getKnowledgeBase } from '../services/dataService';

export default function KnowledgeBaseScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const categories = ['Todas', 'Software', 'Hardware', 'Red'];
  
  const articles = getKnowledgeBase({ 
    category: selectedCategory === 'all' ? null : categories[selectedCategory],
    search: searchQuery 
  });
  
  const totalViews = articles.reduce((sum, article) => sum + article.views, 0);
  const totalLikes = articles.reduce((sum, article) => sum + article.likes, 0);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>Base de Conocimientos</Text>
          <Text style={styles.headerSubtitle}>Soluciones y guías</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={COLORS.textSecondary} />
        <TextInput 
          style={styles.searchInput} 
          placeholder="Buscar artículos..." 
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={20} color={COLORS.textSecondary} />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Ionicons name="document-text-outline" size={24} color={COLORS.primary} />
          <Text style={styles.statNumber}>{articles.length}</Text>
          <Text style={styles.statLabel}>Artículos</Text>
        </View>
        <View style={styles.statBox}>
          <Ionicons name="eye-outline" size={24} color={COLORS.info} />
          <Text style={styles.statNumber}>{totalViews}</Text>
          <Text style={styles.statLabel}>Visitas</Text>
        </View>
        <View style={styles.statBox}>
          <Ionicons name="thumbs-up-outline" size={24} color={COLORS.success} />
          <Text style={styles.statNumber}>{totalLikes}</Text>
          <Text style={styles.statLabel}>Útiles</Text>
        </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesContainer} contentContainerStyle={styles.categoriesContent}>
        {categories.map((cat, index) => (
          <TouchableOpacity 
            key={index} 
            style={[styles.categoryChip, selectedCategory === (index === 0 ? 'all' : index - 1) && styles.categoryChipActive]}
            onPress={() => setSelectedCategory(index === 0 ? 'all' : index - 1)}
          >
            <Text style={[styles.categoryText, selectedCategory === (index === 0 ? 'all' : index - 1) && styles.categoryTextActive]}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Text style={styles.sectionTitle}>Artículos</Text>
      <ScrollView style={styles.articlesList}>
        {articles.length > 0 ? (
          articles.map(article => (
            <TouchableOpacity key={article.id} style={styles.articleCard}>
              <View style={styles.articleHeader}>
                <Text style={styles.articleNumber}>{article.id}</Text>
                <View style={styles.categoryBadge}>
                  <Text style={styles.articleCategory}>{article.category}</Text>
                </View>
              </View>
              <Text style={styles.articleTitle}>{article.title}</Text>
              <Text style={styles.articleContent} numberOfLines={2}>{article.content}</Text>
              <View style={styles.articleStats}>
                <View style={styles.articleStat}>
                  <Ionicons name="eye-outline" size={14} color={COLORS.textSecondary} />
                  <Text style={styles.statText}>{article.views}</Text>
                </View>
                <View style={styles.articleStat}>
                  <Ionicons name="thumbs-up-outline" size={14} color={COLORS.textSecondary} />
                  <Text style={styles.statText}>{article.likes}</Text>
                </View>
                {article.tags && article.tags.length > 0 && (
                  <View style={styles.tagsContainer}>
                    {article.tags.slice(0, 2).map((tag, idx) => (
                      <View key={idx} style={styles.tag}>
                        <Text style={styles.tagText}>{tag}</Text>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Ionicons name="book-outline" size={64} color={COLORS.textLight} />
            <Text style={styles.emptyStateText}>No se encontraron artículos</Text>
            <Text style={styles.emptyStateSubtext}>Intenta ajustar los filtros de búsqueda</Text>
          </View>
        )}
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
  searchContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: COLORS.cardBackground, 
    margin: SIZES.padding, 
    paddingHorizontal: SIZES.padding,
    paddingVertical: SIZES.paddingSmall,
    borderRadius: SIZES.radius,
    ...SHADOWS.small,
  },
  searchInput: { flex: 1, marginLeft: SIZES.paddingSmall, fontSize: SIZES.body, color: COLORS.textPrimary },
  statsRow: { flexDirection: 'row', paddingHorizontal: SIZES.padding, gap: SIZES.paddingSmall },
  statBox: { 
    flex: 1, 
    backgroundColor: COLORS.cardBackground, 
    padding: SIZES.padding, 
    borderRadius: SIZES.radius, 
    alignItems: 'center',
    ...SHADOWS.small,
  },
  statNumber: { fontSize: SIZES.h3, fontWeight: 'bold', color: COLORS.textPrimary, marginTop: 4 },
  statLabel: { fontSize: SIZES.tiny, color: COLORS.textSecondary },
  categoriesContainer: { marginVertical: SIZES.paddingSmall },
  categoriesContent: { paddingHorizontal: SIZES.padding },
  categoryChip: { 
    backgroundColor: COLORS.cardBackground, 
    paddingHorizontal: SIZES.padding, 
    paddingVertical: SIZES.paddingSmall, 
    borderRadius: 20, 
    marginRight: SIZES.paddingSmall,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  categoryChipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  categoryText: { fontSize: SIZES.small, color: COLORS.textSecondary, fontWeight: '600' },
  categoryTextActive: { color: COLORS.textWhite },
  sectionTitle: { fontSize: SIZES.h4, fontWeight: 'bold', color: COLORS.textPrimary, paddingHorizontal: SIZES.padding, marginBottom: SIZES.paddingSmall },
  articlesList: { flex: 1, padding: SIZES.padding },
  articleCard: { 
    backgroundColor: COLORS.cardBackground, 
    borderRadius: SIZES.radius, 
    padding: SIZES.padding, 
    marginBottom: SIZES.padding,
    ...SHADOWS.small,
  },
  articleHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SIZES.paddingSmall },
  articleNumber: { fontSize: SIZES.tiny, fontWeight: 'bold', color: COLORS.primary },
  categoryBadge: {
    backgroundColor: COLORS.lightBlue,
    paddingHorizontal: SIZES.paddingSmall,
    paddingVertical: 2,
    borderRadius: 4,
  },
  articleCategory: { fontSize: SIZES.tiny, color: COLORS.primary, fontWeight: '600' },
  articleTitle: { fontSize: SIZES.body, fontWeight: 'bold', color: COLORS.textPrimary, marginBottom: SIZES.paddingSmall },
  articleContent: { fontSize: SIZES.small, color: COLORS.textSecondary, marginBottom: SIZES.paddingSmall, lineHeight: 20 },
  articleStats: { flexDirection: 'row', alignItems: 'center', gap: SIZES.padding },
  articleStat: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  statText: { fontSize: SIZES.tiny, color: COLORS.textSecondary },
  tagsContainer: { flexDirection: 'row', gap: 4, marginLeft: 'auto' },
  tag: { backgroundColor: COLORS.borderLight, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  tagText: { fontSize: SIZES.tiny, color: COLORS.textSecondary },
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
