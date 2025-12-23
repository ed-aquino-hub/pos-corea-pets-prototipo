// =====================================================
// COREA PETS - Datos del Sistema POS
// =====================================================

// Locales disponibles
export const locales = [
    { id: 1, nombre: 'COREA PETS - Central', direccion: 'Av. Principal 123' },
    { id: 2, nombre: 'COREA PETS - Norte', direccion: 'Calle Norte 456' },
];

// Usuario actual (simulado)
export const usuarioActual = {
    id: 1,
    nombre: 'María García',
    rol: 'Administrador',
    avatar: null,
};

// =====================================================
// SERVICIOS DE GUARDERÍA
// Precios varían por PESO y DURACIÓN
// =====================================================
export const serviciosGuarderia = [
    {
        id: 'guard-dia',
        nombre: 'Guardería Día Completo',
        descripcion: 'Cuidado completo durante 8-10 horas',
        icono: 'Sun',
        categoria: 'guarderia',
        tipoVariante: 'peso',
        variantes: [
            { id: 'guard-dia-peq', nombre: 'Hasta 19kg', precio: 25 },
            { id: 'guard-dia-gra', nombre: '20kg o más', precio: 30 },
        ],
    },
    {
        id: 'guard-media',
        nombre: 'Guardería Media Jornada',
        descripcion: 'Cuidado durante 4-5 horas',
        icono: 'CloudSun',
        categoria: 'guarderia',
        tipoVariante: 'peso',
        variantes: [
            { id: 'guard-media-peq', nombre: 'Hasta 19kg', precio: 18 },
            { id: 'guard-media-gra', nombre: '20kg o más', precio: 22 },
        ],
    },
    {
        id: 'guard-hora',
        nombre: 'Guardería por Hora',
        descripcion: 'Cuidado flexible por horas',
        icono: 'Clock',
        categoria: 'guarderia',
        tipoVariante: 'peso',
        variantes: [
            { id: 'guard-hora-peq', nombre: 'Hasta 19kg', precio: 5 },
            { id: 'guard-hora-gra', nombre: '20kg o más', precio: 6 },
        ],
    },
];

// =====================================================
// SERVICIOS DE PELUQUERÍA
// Precios varían por TAMAÑO y NIVEL
// =====================================================
export const serviciosPeluqueria = [
    {
        id: 'pelu-basico',
        nombre: 'Peluquería Básica',
        descripcion: 'Baño, secado y cepillado',
        icono: 'Scissors',
        categoria: 'peluqueria',
        tipoVariante: 'tamano',
        variantes: [
            { id: 'pelu-basico-p', nombre: 'Pequeño', precio: 25 },
            { id: 'pelu-basico-m', nombre: 'Mediano', precio: 35 },
            { id: 'pelu-basico-g', nombre: 'Grande', precio: 45 },
            { id: 'pelu-basico-sg', nombre: 'Super Grande', precio: 55 },
        ],
    },
    {
        id: 'pelu-vip',
        nombre: 'Peluquería VIP',
        descripcion: 'Baño especial, corte, secado, perfume y lazo',
        icono: 'Sparkles',
        categoria: 'peluqueria',
        tipoVariante: 'tamano',
        variantes: [
            { id: 'pelu-vip-p', nombre: 'Pequeño', precio: 45 },
            { id: 'pelu-vip-m', nombre: 'Mediano', precio: 55 },
            { id: 'pelu-vip-g', nombre: 'Grande', precio: 70 },
            { id: 'pelu-vip-sg', nombre: 'Super Grande', precio: 85 },
        ],
    },
    {
        id: 'pelu-premium',
        nombre: 'Peluquería Premium',
        descripcion: 'Tratamiento spa completo, aromaterapia y masaje',
        icono: 'Crown',
        categoria: 'peluqueria',
        tipoVariante: 'tamano',
        variantes: [
            { id: 'pelu-premium-p', nombre: 'Pequeño', precio: 60 },
            { id: 'pelu-premium-m', nombre: 'Mediano', precio: 75 },
            { id: 'pelu-premium-g', nombre: 'Grande', precio: 90 },
            { id: 'pelu-premium-sg', nombre: 'Super Grande', precio: 110 },
        ],
    },
    {
        id: 'corte-unas',
        nombre: 'Corte de Uñas',
        descripcion: 'Servicio rápido de corte de uñas',
        icono: 'Hand',
        categoria: 'peluqueria',
        tipoVariante: null,
        precio: 8,
    },
    {
        id: 'limpieza-oidos',
        nombre: 'Limpieza de Oídos',
        descripcion: 'Limpieza profesional de oídos',
        icono: 'Ear',
        categoria: 'peluqueria',
        tipoVariante: null,
        precio: 10,
    },
];

// =====================================================
// PRODUCTOS
// Stock simple y precio fijo
// =====================================================
export const productos = [
    {
        id: 'prod-1',
        nombre: 'Collar Antiparasitario',
        descripcion: 'Protección 8 meses',
        precio: 28,
        stock: 15,
        categoria: 'accesorios',
        icono: 'CircleDot',
    },
    {
        id: 'prod-2',
        nombre: 'Shampoo Antipulgas',
        descripcion: '500ml - Fórmula suave',
        precio: 12,
        stock: 20,
        categoria: 'higiene',
        icono: 'Droplets',
    },
    {
        id: 'prod-3',
        nombre: 'Cepillo Desenredante',
        descripcion: 'Para todo tipo de pelo',
        precio: 15,
        stock: 8,
        categoria: 'accesorios',
        icono: 'Brush',
    },
    {
        id: 'prod-4',
        nombre: 'Snacks Premium',
        descripcion: 'Bolsa 200g - Sabor pollo',
        precio: 8,
        stock: 30,
        categoria: 'alimentacion',
        icono: 'Cookie',
    },
    {
        id: 'prod-5',
        nombre: 'Correa Reflectante',
        descripcion: '1.5m - Varios colores',
        precio: 22,
        stock: 12,
        categoria: 'accesorios',
        icono: 'Link',
    },
    {
        id: 'prod-6',
        nombre: 'Juguete Mordedor',
        descripcion: 'Material resistente',
        precio: 10,
        stock: 18,
        categoria: 'juguetes',
        icono: 'Bone',
    },
    {
        id: 'prod-7',
        nombre: 'Vitaminas Caninas',
        descripcion: '60 tabletas',
        precio: 18,
        stock: 10,
        categoria: 'salud',
        icono: 'Pill',
    },
    {
        id: 'prod-8',
        nombre: 'Cama Ortopédica M',
        descripcion: 'Para perros medianos',
        precio: 45,
        stock: 5,
        categoria: 'descanso',
        icono: 'Bed',
    },
];

// =====================================================
// CLIENTES Y MASCOTAS
// =====================================================
export const clientes = [
    {
        id: 1,
        nombre: 'Juan Pérez',
        telefono: '612345678',
        email: 'juan@email.com',
        mascotas: [
            { id: 101, nombre: 'Max', especie: 'Perro', raza: 'Golden Retriever', peso: 32, edad: 4 },
            { id: 102, nombre: 'Luna', especie: 'Gato', raza: 'Siamés', peso: 4, edad: 2 },
        ],
    },
    {
        id: 2,
        nombre: 'Ana Martínez',
        telefono: '623456789',
        email: 'ana@email.com',
        mascotas: [
            { id: 201, nombre: 'Rocky', especie: 'Perro', raza: 'Bulldog Francés', peso: 12, edad: 3 },
        ],
    },
    {
        id: 3,
        nombre: 'Carlos López',
        telefono: '634567890',
        email: 'carlos@email.com',
        mascotas: [
            { id: 301, nombre: 'Bella', especie: 'Perro', raza: 'Yorkshire', peso: 3, edad: 5 },
            { id: 302, nombre: 'Thor', especie: 'Perro', raza: 'Pastor Alemán', peso: 38, edad: 2 },
        ],
    },
    {
        id: 4,
        nombre: 'Laura Sánchez',
        telefono: '645678901',
        email: 'laura@email.com',
        mascotas: [
            { id: 401, nombre: 'Coco', especie: 'Perro', raza: 'Caniche', peso: 8, edad: 6 },
        ],
    },
];

// =====================================================
// CITAS PRÓXIMAS (para Dashboard)
// =====================================================
export const citasProximas = [
    {
        id: 1,
        fecha: '2024-12-23',
        hora: '09:00',
        cliente: 'Juan Pérez',
        mascota: 'Max',
        servicio: 'Peluquería VIP',
        estado: 'confirmada',
    },
    {
        id: 2,
        fecha: '2024-12-23',
        hora: '10:30',
        cliente: 'Ana Martínez',
        mascota: 'Rocky',
        servicio: 'Guardería Día Completo',
        estado: 'confirmada',
    },
    {
        id: 3,
        fecha: '2024-12-23',
        hora: '11:00',
        cliente: 'Carlos López',
        mascota: 'Bella',
        servicio: 'Corte de Uñas',
        estado: 'pendiente',
    },
    {
        id: 4,
        fecha: '2024-12-23',
        hora: '14:00',
        cliente: 'Laura Sánchez',
        mascota: 'Coco',
        servicio: 'Peluquería Básica',
        estado: 'confirmada',
    },
    {
        id: 5,
        fecha: '2024-12-24',
        hora: '09:30',
        cliente: 'Carlos López',
        mascota: 'Thor',
        servicio: 'Peluquería Premium',
        estado: 'pendiente',
    },
];

// =====================================================
// ESTADÍSTICAS DEL DASHBOARD
// =====================================================
export const estadisticas = {
    ingresosHoy: 485,
    ingresosSemana: 2340,
    ingresosMes: 8750,
    citasHoy: 8,
    citasSemana: 42,
    mascotasAtendidas: 156,
    clientesActivos: 89,
};

// Combinar todos los servicios
export const todosLosServicios = [...serviciosGuarderia, ...serviciosPeluqueria];
