// Colores basados en el diseño de Figma
export const COLORS = {
  primary: '#2463EB',
  secondary: '#3B82F6',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  critical: '#DC2626',
  info: '#0EA5E9',
  
  // Estados de tickets
  open: '#2463EB',
  inProgress: '#F59E0B',
  resolved: '#10B981',
  closed: '#6B7280',
  
  // Prioridades
  highPriority: '#EF4444',
  mediumPriority: '#F59E0B',
  lowPriority: '#10B981',
  
  // Background
  background: '#F3F4F6',
  cardBackground: '#FFFFFF',
  lightBlue: '#EFF6FF',
  
  // Text
  textPrimary: '#111827',
  textSecondary: '#6B7280',
  textLight: '#9CA3AF',
  textWhite: '#FFFFFF',
  
  // Borders
  border: '#E5E7EB',
  borderLight: '#F3F4F6',
};

export const SIZES = {
  // Padding
  padding: 16,
  paddingSmall: 8,
  paddingLarge: 24,
  
  // Margin
  margin: 16,
  marginSmall: 8,
  marginLarge: 24,
  
  // Border radius
  radiusSmall: 8,
  radius: 12,
  radiusLarge: 16,
  radiusXL: 20,
  
  // Font sizes
  h1: 28,
  h2: 24,
  h3: 20,
  h4: 18,
  body: 16,
  small: 14,
  tiny: 12,
};

export const FONTS = {
  regular: 'System',
  medium: 'System',
  bold: 'System',
  semiBold: 'System',
};

export const SHADOWS = {
  small: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
};
