// Mock Data Service - Simula datos de la API
let mockTickets = [
  {
    id: 'TKT-001',
    title: 'Impresora no responde en oficina 302',
    description: 'La impresora HP LaserJet de la oficina 302 no responde a los comandos de impresión. El problema comenzó esta mañana.',
    status: 'open',
    priority: 'high',
    category: 'Hardware',
    department: 'Administración',
    assignedTo: 'Juan Técnico',
    assignedToId: 'tech-1',
    createdBy: 'María García',
    createdAt: new Date(Date.now() - 86400000).toISOString(), // 1 día atrás
    updatedAt: new Date(Date.now() - 3600000).toISOString(),
    dueDate: new Date(Date.now() + 172800000).toISOString(), // 2 días adelante
    comments: [],
    attachments: [],
  },
  {
    id: 'TKT-002',
    title: 'No puedo acceder a la aplicación de contabilidad',
    description: 'Al intentar ingresar a SAP, me muestra error de autenticación. Ya intenté restablecer la contraseña pero persiste el problema.',
    status: 'inProgress',
    priority: 'critical',
    category: 'Software',
    department: 'Finanzas',
    assignedTo: 'Ana Soporte',
    assignedToId: 'tech-2',
    createdBy: 'Carlos Pérez',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 1800000).toISOString(),
    dueDate: new Date(Date.now() + 86400000).toISOString(),
    comments: [
      {
        id: 'comment-1',
        author: 'Ana Soporte',
        text: 'Revisando los permisos de usuario...',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
      }
    ],
    attachments: [],
  },
  {
    id: 'TKT-003',
    title: 'Conexión a internet intermitente',
    description: 'La conexión de red se cae constantemente en el área de ventas.',
    status: 'resolved',
    priority: 'medium',
    category: 'Red',
    department: 'Ventas',
    assignedTo: 'Miguel Redes',
    assignedToId: 'tech-3',
    createdBy: 'Laura Martínez',
    createdAt: new Date(Date.now() - 172800000).toISOString(), // 2 días atrás
    updatedAt: new Date(Date.now() - 7200000).toISOString(),
    resolvedAt: new Date(Date.now() - 7200000).toISOString(),
    dueDate: new Date(Date.now() + 86400000).toISOString(),
    comments: [],
    attachments: [],
    resolution: 'Se reinició el switch de red y se actualizó el firmware.',
  },
];

export const mockTechnicians = [
  {
    id: 'tech-1',
    name: 'Juan Técnico',
    specialty: 'Hardware y Redes',
    status: 'available',
    email: 'juan.tecnico@empresa.com',
    phone: '+52 555 111 2222',
    rating: 4.8,
    ticketsResolved: 156,
    avgResponseTime: '15.7 min',
    avgResolutionTime: '2.5 hrs',
    currentLoad: 2,
    avatar: null,
  },
  {
    id: 'tech-2',
    name: 'Ana Soporte',
    specialty: 'Software y Aplicaciones',
    status: 'busy',
    email: 'ana.soporte@empresa.com',
    phone: '+52 555 333 4444',
    rating: 4.9,
    ticketsResolved: 203,
    avgResponseTime: '12.3 min',
    avgResolutionTime: '1.8 hrs',
    currentLoad: 5,
    avatar: null,
  },
  {
    id: 'tech-3',
    name: 'Miguel Redes',
    specialty: 'Infraestructura de Red',
    status: 'available',
    email: 'miguel.redes@empresa.com',
    phone: '+52 555 555 6666',
    rating: 4.7,
    ticketsResolved: 189,
    avgResponseTime: '18.2 min',
    avgResolutionTime: '3.1 hrs',
    currentLoad: 3,
    avatar: null,
  },
];

export const mockIncidents = [
  {
    id: 'INC-001',
    title: 'Caída del servidor principal',
    type: 'critical',
    status: 'resolved',
    description: 'El servidor principal dejó de responder.',
    affectedUsers: 85,
    responseTime: '7.6 min',
    resolutionTime: '2.9 hrs',
    slaStatus: 'met',
    createdAt: new Date(Date.now() - 259200000).toISOString(), // 3 días atrás
    resolvedAt: new Date(Date.now() - 248800000).toISOString(),
  },
];

export const mockKnowledgeBase = [
  {
    id: 'kb-1',
    title: 'Conectarse a la VPN corporativa',
    category: 'Red',
    views: 421,
    likes: 389,
    content: 'Guía paso a paso para configurar la VPN...',
    tags: ['VPN', 'Conexión', 'Remoto'],
    createdAt: new Date(Date.now() - 2592000000).toISOString(), // 30 días atrás
    updatedAt: new Date(Date.now() - 864000000).toISOString(),
  },
  {
    id: 'kb-2',
    title: 'Configurar correo en dispositivo móvil',
    category: 'Software',
    views: 312,
    likes: 278,
    content: 'Instrucciones para configurar el correo corporativo...',
    tags: ['Email', 'Móvil', 'Configuración'],
    createdAt: new Date(Date.now() - 2592000000).toISOString(),
    updatedAt: new Date(Date.now() - 864000000).toISOString(),
  },
];

export const mockSLAConfig = [
  {
    priority: 'Crítica',
    responseTime: '15 min',
    resolutionTime: '4 hrs',
    escalationTime: '30 min',
  },
  {
    priority: 'Alta',
    responseTime: '30 min',
    resolutionTime: '8 hrs',
    escalationTime: '1 hr',
  },
  {
    priority: 'Media',
    responseTime: '2 hrs',
    resolutionTime: '24 hrs',
    escalationTime: '4 hrs',
  },
  {
    priority: 'Baja',
    responseTime: '4 hrs',
    resolutionTime: '48 hrs',
    escalationTime: '8 hrs',
  },
];

export const mockFeedback = [
  {
    id: 'fb-1',
    ticketId: 'TKT-003',
    technicianId: 'tech-3',
    rating: 5,
    comment: 'Excelente servicio, muy rápido y profesional.',
    createdAt: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    id: 'fb-2',
    ticketId: 'TKT-001',
    technicianId: 'tech-1',
    rating: 4,
    comment: 'Buen trabajo, aunque tardó un poco más de lo esperado.',
    createdAt: new Date(Date.now() - 172800000).toISOString(),
  },
];

// Funciones para obtener datos
export const getTickets = (filters = {}) => {
  let tickets = [...mockTickets];
  
  if (filters.status) {
    tickets = tickets.filter(t => t.status === filters.status);
  }
  
  if (filters.priority) {
    tickets = tickets.filter(t => t.priority === filters.priority);
  }
  
  if (filters.search) {
    const search = filters.search.toLowerCase();
    tickets = tickets.filter(t => 
      t.title.toLowerCase().includes(search) ||
      t.description.toLowerCase().includes(search) ||
      t.id.toLowerCase().includes(search)
    );
  }
  
  return tickets;
};

export const getTicketById = (id) => {
  return mockTickets.find(t => t.id === id);
};

export const getTechnicians = (filters = {}) => {
  let technicians = [...mockTechnicians];
  
  if (filters.status) {
    technicians = technicians.filter(t => t.status === filters.status);
  }
  
  return technicians;
};

export const getKnowledgeBase = (filters = {}) => {
  let articles = [...mockKnowledgeBase];
  
  if (filters.category) {
    articles = articles.filter(a => a.category === filters.category);
  }
  
  if (filters.search) {
    const search = filters.search.toLowerCase();
    articles = articles.filter(a => 
      a.title.toLowerCase().includes(search) ||
      a.content.toLowerCase().includes(search)
    );
  }
  
  return articles;
};

export const getStatistics = () => {
  return {
    totalTickets: mockTickets.length,
    openTickets: mockTickets.filter(t => t.status === 'open').length,
    inProgressTickets: mockTickets.filter(t => t.status === 'inProgress').length,
    resolvedTickets: mockTickets.filter(t => t.status === 'resolved').length,
    criticalTickets: mockTickets.filter(t => t.priority === 'critical').length,
    avgResponseTime: '7.6 min',
    avgResolutionTime: '2.9 hrs',
    slaCompliance: 85.2,
    customerSatisfaction: 4.8,
    satisfactionRate: 75,
  };
};

// Función para generar ID único
const generateTicketId = () => {
  const count = mockTickets.length + 1;
  return `TKT-${String(count).padStart(3, '0')}`;
};

// Crear nuevo ticket
export const createTicket = (ticketData) => {
  try {
    const newTicket = {
      id: generateTicketId(),
      title: ticketData.title,
      description: ticketData.description,
      status: 'open',
      priority: ticketData.priority || 'medium',
      category: ticketData.category || 'Software',
      department: ticketData.department || 'General',
      assignedTo: null,
      assignedToId: null,
      createdBy: ticketData.createdBy || 'Usuario',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      dueDate: new Date(Date.now() + 172800000).toISOString(), // 2 días adelante
      comments: [],
      attachments: ticketData.attachments || [],
    };

    // Asignación automática basada en categoría
    const availableTechs = mockTechnicians.filter(t => t.status === 'available');
    if (availableTechs.length > 0) {
      const matchingTech = availableTechs.find(t => 
        t.specialty.toLowerCase().includes(ticketData.category?.toLowerCase() || '')
      ) || availableTechs[0];
      
      newTicket.assignedTo = matchingTech.name;
      newTicket.assignedToId = matchingTech.id;
    }

    mockTickets.unshift(newTicket);
    return { success: true, ticket: newTicket };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Actualizar ticket
export const updateTicket = (ticketId, updates) => {
  try {
    const index = mockTickets.findIndex(t => t.id === ticketId);
    if (index === -1) {
      return { success: false, error: 'Ticket no encontrado' };
    }

    const updatedTicket = {
      ...mockTickets[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    // Si se marca como resuelto, agregar fecha de resolución
    if (updates.status === 'resolved' && !updatedTicket.resolvedAt) {
      updatedTicket.resolvedAt = new Date().toISOString();
    }

    mockTickets[index] = updatedTicket;
    return { success: true, ticket: updatedTicket };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Eliminar ticket
export const deleteTicket = (ticketId) => {
  try {
    const index = mockTickets.findIndex(t => t.id === ticketId);
    if (index === -1) {
      return { success: false, error: 'Ticket no encontrado' };
    }

    mockTickets.splice(index, 1);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Agregar comentario a ticket
export const addCommentToTicket = (ticketId, commentData) => {
  try {
    const ticket = mockTickets.find(t => t.id === ticketId);
    if (!ticket) {
      return { success: false, error: 'Ticket no encontrado' };
    }

    const newComment = {
      id: `comment-${Date.now()}`,
      author: commentData.author,
      text: commentData.text,
      timestamp: new Date().toISOString(),
    };

    if (!ticket.comments) {
      ticket.comments = [];
    }

    ticket.comments.push(newComment);
    ticket.updatedAt = new Date().toISOString();

    return { success: true, ticket };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
