import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('newpassword', 10);

  // Crear usuario solo si no existe
  const existingUser = await prisma.user.findUnique({
    where: { email: 'newadmin@example.com' }
  });

  if (!existingUser) {
    await prisma.user.create({
      data: {
        email: 'newadmin@example.com',
        password: hashedPassword,
      },
    });
  }

  await prisma.property.createMany({
    data: [
      {
        title: 'Departamento 101, Eugenio Gálvez 139',
        type: 'Venta',
        price: 45000,
        location: 'Urbanización Federico Villareal',
        city: 'Chiclayo',
        bedrooms: 1,
        bathrooms: 1,
        area: 51,
        mainImage: 'https://xpert-development.com/descargas/kaluconstruye/SF1-101/SF1-101-Foto1.jpeg',
        images: 'https://xpert-development.com/descargas/kaluconstruye/SF1-101/SF1-101-Foto1.jpeg,https://xpert-development.com/descargas/kaluconstruye/SF1-101/SF1-101-Foto2.jpeg,https://xpert-development.com/descargas/kaluconstruye/SF1-101/SF1-101-Foto3.jpeg,https://xpert-development.com/descargas/kaluconstruye/SF1-101/SF1-101-Foto4.jpeg,https://xpert-development.com/descargas/kaluconstruye/SF1-101/SF1-101-Foto5.jpeg',
        description: 'Moderno flat de lujo de 51 m² en el prestigioso Edificio Sagrada Familia 1. Ubicado en el primer piso con acceso directo desde la calle, es una excelente opción tanto para vivienda como para uso comercial u oficina privada en una de las zonas más exclusivas y consolidadas de Chiclayo.',
        featured: true,
        apartmentFeatures: 'Sala-comedor estilo americano con diseño abierto,1 habitación principal con baño privado,Ventilación natural en ambos frentes,Vista panorámica de 360°,Iluminación LED integrada,Lavandería con tendal en el último nivel',
        buildingFeatures: 'Lobby amoblado en el primer piso,Ascensor moderno con acceso a todos los niveles,Ubicación frente a parque con áreas verdes,Estacionamientos públicos cercanos para más de 200 vehículos',
      },
      {
        title: 'Departamento Dúplex 302, Soto Martínez 108',
        type: 'Venta',
        price: 110000,
        location: 'Urbanización Federico Villareal',
        city: 'Chiclayo',
        bedrooms: 4,
        bathrooms: 3,
        area: 106,
        mainImage: 'https://xpert-development.com/descargas/kaluconstruye/SF2-302/SF2-302-Foto1.png',
        images: 'https://xpert-development.com/descargas/kaluconstruye/SF2-302/SF2-302-Foto1.png,https://xpert-development.com/descargas/kaluconstruye/SF2-302/SF2-302-Foto2.png,https://xpert-development.com/descargas/kaluconstruye/SF2-302/SF2-302-Foto3.png,https://xpert-development.com/descargas/kaluconstruye/SF2-302/SF2-302-Foto4.png,https://xpert-development.com/descargas/kaluconstruye/SF2-302/SF2-302-Foto5.png,https://xpert-development.com/descargas/kaluconstruye/SF2-302/SF2-302-Foto6.png',
        description: 'Exclusivo flat dúplex de 106 m² en el Edificio Sagrada Familia 2. Ocupa el tercer y cuarto piso, ofreciendo una distribución ideal para familias que valoran el confort, el diseño y la funcionalidad en una zona de constante crecimiento en Chiclayo.',
        featured: true,
        apartmentFeatures: 'Sala-comedor y cocina estilo americano,4 habitaciones en total (1 principal con baño, 3 secundarias con baño compartido),Ventilación natural en ambos frentes,Vista panorámica de 360°,Iluminación LED integrada,Baño de visitas en el primer nivel,Lavandería con tendal en el último nivel',
        buildingFeatures: 'Lobby amoblado en el primer piso,Ascensor moderno con acceso a todos los niveles,Ubicación dentro de un parque, rodeado de áreas verdes,Techos decorativos con iluminación LED,Estacionamientos públicos cercanos',
      },
    ],
  });

  const testimonials = [
    {
      quote: "Kaluconstruye hizo que la compra de nuestra primera casa fuera una experiencia increíblemente sencilla. ¡Totalmente recomendados!",
      author: "Ana García",
      location: "Chiclayo, Perú",
    },
    {
      quote: "El equipo de Kaluconstruye es muy profesional y atento. Encontraron la propiedad perfecta para mi negocio en tiempo récord.",
      author: "Carlos Rodríguez",
      location: "Lima, Perú",
    },
    {
      quote: "Excelente servicio al cliente y una gran variedad de propiedades. Estoy muy feliz con mi nueva inversión.",
      author: "María Fernanda",
      location: "Trujillo, Perú",
    },
  ];

  for (const testimonial of testimonials) {
    await prisma.testimonial.upsert({
      where: { author: testimonial.author }, // Asume que el autor es único para evitar duplicados
      update: {},
      create: testimonial,
    });
  }

  // Agregar servicios iniciales
  await prisma.service.createMany({
    data: [
      {
        title: 'Asesoría Inmobiliaria',
        description: 'Servicio profesional de asesoría para comprar, vender o alquilar propiedades. Nuestros expertos te guían en cada paso del proceso.',
        imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=300&fit=crop'
      },
      {
        title: 'Gestión de Proyectos',
        description: 'Gestión completa de proyectos de construcción y remodelación. Coordinamos todos los aspectos para garantizar el éxito de tu proyecto.',
        imageUrl: 'https://images.unsplash.com/photo-1512185935689-68e128b0a7f0?w=400&h=300&fit=crop'
      },
      {
        title: 'Valuación de Propiedades',
        description: 'Servicios profesionales de valuación con métodos actualizados y certificados. Te ayudamos a determinar el valor real de tu propiedad.',
        imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop'
      },
      {
        title: 'Marketing Inmobiliario',
        description: 'Estrategias de marketing digital y tradicional para maximizar la visibilidad de tus propiedades y atraer compradores calificados.',
        imageUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=300&fit=crop'
      }
    ],
  });

  // Configuración inicial del menú
  const defaultNavItems = [
    { id: 'home', name: 'Inicio', path: '/', visible: true },
    { id: 'properties', name: 'Propiedades', path: '/propiedades', visible: true },
    { id: 'about', name: 'Nosotros', path: '/nosotros', visible: true },
    { id: 'services', name: 'Servicios', path: '/servicios', visible: true },
    { id: 'blog', name: 'Blog', path: '/blog', visible: true },
    { id: 'contact', name: 'Contacto', path: '/contacto', visible: true }
  ];

  // Actualizar settings con la configuración del menú y estilos iniciales
  await prisma.siteSettings.update({
    where: { id: 1 },
    data: {
      navItemsVisibility: JSON.stringify(defaultNavItems),
      // Estilos iniciales
      primaryColor: '#2563eb',
      secondaryColor: '#64748b',
      fontFamily: 'Inter',
      fontSize: '16px',
      buttonRadius: '0.375rem',
      animationSpeed: '300ms'
    }
  });

  console.log('Database seeded successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });