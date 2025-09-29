import express from 'express';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

router.get('/properties', async (req, res) => {
  try {
    const properties = await prisma.property.findMany();
    res.json(properties);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.get('/properties/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const property = await prisma.property.findUnique({
      where: { id },
    });
    if (property) {
      res.json(property);
    } else {
      res.status(404).json({ message: 'Property not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.post('/properties', async (req, res) => {
  try {
    // Convertir campos numéricos si vienen como string
    const propertyData = { ...req.body };
    if (propertyData.price) {
      propertyData.price = parseFloat(propertyData.price);
    }
    if (propertyData.bedrooms) {
      propertyData.bedrooms = parseInt(propertyData.bedrooms);
    }
    if (propertyData.bathrooms) {
      propertyData.bathrooms = parseInt(propertyData.bathrooms);
    }
    if (propertyData.area) {
      propertyData.area = parseFloat(propertyData.area);
    }
    
    const newProperty = await prisma.property.create({
      data: propertyData,
    });
    res.status(201).json(newProperty);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});


router.put('/properties/:id', async (req, res) => {
  const { id } = req.params;
  try {
    // Convertir campos numéricos si vienen como string
    const propertyData = { ...req.body };
    if (propertyData.price) {
      propertyData.price = parseFloat(propertyData.price);
    }
    if (propertyData.bedrooms) {
      propertyData.bedrooms = parseInt(propertyData.bedrooms);
    }
    if (propertyData.bathrooms) {
      propertyData.bathrooms = parseInt(propertyData.bathrooms);
    }
    if (propertyData.area) {
      propertyData.area = parseFloat(propertyData.area);
    }
    
    const updatedProperty = await prisma.property.update({
      where: { id },
      data: propertyData,
    });
    res.json(updatedProperty);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});


router.delete('/properties/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.property.delete({
      where: { id },
    });
    res.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.get('/settings', async (req, res) => {
  try {
    let settings = await prisma.siteSettings.findUnique({
      where: { id: 1 },
    });

    if (!settings) {
      settings = await prisma.siteSettings.create({
        data: {
          id: 1,
          logoUrl: '',
          primaryColor: '#000000',
          contactEmail: '',
          phone: '',
          address: '',
          facebookUrl: '',
          instagramUrl: '',
          linkedinUrl: '',
          navItemsVisibility: '{}',
          homeFeatures: '[]',
          homeCallToAction: '{}',
          contactFormFields: '[]',
        },
      });
    }

    // Parse JSON strings into objects
    const fieldsToParse = [
      'navItemsVisibility',
      'homeFeatures',
      'homeCallToAction',
      'contactFormFields',
    ];

    const parsedSettings = { ...settings } as any;

    fieldsToParse.forEach(field => {
      if (parsedSettings[field]) {
        try {
          parsedSettings[field] = JSON.parse(parsedSettings[field]);
        } catch (e) {
          console.error(`Error parsing field ${field}:`, e);
          // If parsing fails, decide on a fallback.
          // For array fields, an empty array. For object fields, an empty object.
          if (field === 'homeFeatures' || field === 'contactFormFields') {
            parsedSettings[field] = [];
          } else {
            parsedSettings[field] = {};
          }
        }
      } else {
        // If the field is null or undefined, initialize it properly.
        if (field === 'homeFeatures' || field === 'contactFormFields') {
          parsedSettings[field] = [];
        } else {
          parsedSettings[field] = {};
        }
      }
    });

    res.json(parsedSettings);
  } catch (error) {
    console.error('Error in GET /settings:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.put('/settings', async (req, res) => {
  try {
    console.log('=== SETTINGS UPDATE REQUEST RECEIVED ===');
    console.log('Raw request body:', JSON.stringify(req.body, null, 2));

    const { ...dataFromRequest } = req.body;

    // Asegurarse de que ciertos campos que deben ser JSON strings se manejen adecuadamente
    const fieldsToProcessAsJson = [
      'navItemsVisibility',
      'homeFeatures',
      'homeCallToAction',
      'contactFormFields'
    ];

    const dataToUpdate: { [key: string]: any } = {};

    for (const key in dataFromRequest) {
      if (Object.prototype.hasOwnProperty.call(dataFromRequest, key)) {
        const value = dataFromRequest[key];
        if (fieldsToProcessAsJson.includes(key)) {
          if (Array.isArray(value) || (typeof value === 'object' && value !== null)) {
            dataToUpdate[key] = JSON.stringify(value);
          } else if (typeof value === 'string') {
            // Asumir que ya es un JSON string válido, o un string vacío
            dataToUpdate[key] = value;
          } else {
            // Si es nulo o indefinido, usar un string de array/objeto vacío por defecto
            dataToUpdate[key] = Array.isArray(value) ? '[]' : '{}';
          }
        } else {
          dataToUpdate[key] = value;
        }
      }
    }
    
    // Eliminar 'id' del cuerpo de la solicitud para evitar que Prisma intente actualizarlo
    if (dataToUpdate.id) {
      delete dataToUpdate.id;
    }

    console.log('Data prepared for Prisma update:', JSON.stringify(dataToUpdate, null, 2));

    const updatedSettings = await prisma.siteSettings.update({
      where: { id: 1 },
      data: dataToUpdate,
    });

    console.log('=== SETTINGS UPDATE SUCCESSFUL ===');
    console.log('Updated settings from DB:', JSON.stringify(updatedSettings, null, 2));

    // Parse the fields before sending the response to ensure consistency with GET /settings
    const fieldsToParse = [
      'navItemsVisibility',
      'homeFeatures',
      'homeCallToAction',
      'contactFormFields',
    ];

    const parsedSettings = { ...updatedSettings } as any;

    fieldsToParse.forEach(field => {
      if (parsedSettings[field]) {
        try {
          parsedSettings[field] = JSON.parse(parsedSettings[field]);
        } catch (e) {
          console.error(`Error parsing field ${field} in PUT response:`, e);
          if (field === 'homeFeatures' || field === 'contactFormFields') {
            parsedSettings[field] = [];
          } else {
            parsedSettings[field] = {};
          }
        }
      }
    });

    res.json(parsedSettings);

  } catch (error) {
    console.error('XXX FAILED TO UPDATE SETTINGS XXX');
    
    // Loguear el error con más detalle, especialmente los errores de Prisma
    if (error instanceof Error && 'code' in error && 'meta' in error) { // Prisma-specific error
        console.error(`Prisma Error Code: ${error.code}`);
        console.error('Prisma Meta:', JSON.stringify((error as any).meta, null, 2));
        console.error(`Error Message: ${error.message}`);
    } else if (error instanceof Error) {
        console.error(`Error Type: ${error.constructor.name}`);
        console.error(`Error Message: ${error.message}`);
        console.error(`Error Stack: ${error.stack}`);
    } else {
        console.error('Unknown error type:', error);
    }

    res.status(500).json({
      message: 'Failed to update settings.',
      error: error instanceof Error ? error.message : 'An unknown error occurred.',
      details: error,
    });
  }
});

router.get('/privacy-policy', async (req, res) => {
  try {
    let privacyPolicy = await prisma.privacyPolicy.findUnique({
      where: { id: 1 },
    });

    if (!privacyPolicy) {
      privacyPolicy = await prisma.privacyPolicy.create({
        data: {
          id: 1,
          content: 'Default privacy policy content.',
        },
      });
    }
    res.json(privacyPolicy);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.put('/privacy-policy', async (req, res) => {
  try {
    const updatedPrivacyPolicy = await prisma.privacyPolicy.update({
      where: { id: 1 },
      data: req.body,
    });
    res.json(updatedPrivacyPolicy);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.get('/blog-posts', async (req, res) => {
  try {
    const blogPosts = await prisma.blogPost.findMany();
    res.json(blogPosts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.get('/blog-posts/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const blogPost = await prisma.blogPost.findUnique({
      where: { id },
    });
    if (blogPost) {
      res.json(blogPost);
    } else {
      res.status(404).json({ message: 'Blog post not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.post('/blog-posts', async (req, res) => {
  try {
    const { title, author, excerpt, imageUrl, content, date } = req.body;
    
    // Si no se proporciona fecha, usar la fecha actual
    const postDate = date || new Date().toISOString().split('T')[0];
    
    const newBlogPost = await prisma.blogPost.create({
      data: {
        title,
        author,
        excerpt,
        imageUrl,
        content,
        date: postDate,
      },
    });
    res.status(201).json(newBlogPost);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.put('/blog-posts/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const updatedBlogPost = await prisma.blogPost.update({
      where: { id },
      data: req.body,
    });
    res.json(updatedBlogPost);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.delete('/blog-posts/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const blogPost = await prisma.blogPost.findUnique({
      where: { id },
    });
    
    if (!blogPost) {
      return res.status(404).json({ message: 'Blog post not found' });
    }
    
    await prisma.blogPost.delete({
      where: { id },
    });
    res.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.get('/testimonials', async (req, res) => {
  try {
    console.log('Fetching testimonials...');
    const testimonials = await prisma.testimonial.findMany();
    console.log('Testimonials found:', testimonials);
    res.json(testimonials);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.get('/testimonials/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const testimonial = await prisma.testimonial.findUnique({
      where: { id },
    });
    if (testimonial) {
      res.json(testimonial);
    } else {
      res.status(404).json({ message: 'Testimonial not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.post('/testimonials', async (req, res) => {
  try {
    const newTestimonial = await prisma.testimonial.create({
      data: req.body,
    });
    res.status(201).json(newTestimonial);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.put('/testimonials/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const updatedTestimonial = await prisma.testimonial.update({
      where: { id },
      data: req.body,
    });
    res.json(updatedTestimonial);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.delete('/testimonials/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.testimonial.delete({
      where: { id },
    });
    res.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

import jwt from 'jsonwebtoken'; // Import jsonwebtoken

// Middleware de autenticación
const authenticateToken = (req: any, res: any, next: any) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (token == null) return res.status(401).json({ message: 'Authentication token required' });

  jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key', (err: any, user: any) => {
    if (err) return res.status(403).json({ message: 'Invalid or expired token' });
    req.user = user;
    next();
  });
};

// Service Routes
router.get('/services', async (req, res) => {
  try {
    console.log('=== GET /services endpoint called ===');
    const services = await prisma.service.findMany();
    console.log('Services found:', services.length);
    console.log('Services data:', services);
    res.json(services);
  } catch (error) {
    console.error('Error in GET /services:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.get('/services/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const service = await prisma.service.findUnique({
      where: { id },
    });
    if (service) {
      res.json(service);
    } else {
      res.status(404).json({ message: 'Service not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.post('/services', authenticateToken, async (req: any, res) => {
  try {
    console.log('=== POST /services endpoint called ===');
    console.log('Request body:', req.body);
    
    const newService = await prisma.service.create({
      data: req.body,
    });
    console.log('Service created successfully:', newService);
    res.status(201).json(newService);
  } catch (error) {
    console.error('Error in POST /services:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.put('/services/:id', authenticateToken, async (req: any, res) => {
  const { id } = req.params;
  try {
    console.log('=== PUT /services/:id endpoint called ===');
    console.log('Service ID:', id);
    console.log('Request body:', req.body);
    
    const updatedService = await prisma.service.update({
      where: { id },
      data: req.body,
    });
    console.log('Service updated successfully:', updatedService);
    res.json(updatedService);
  } catch (error) {
    console.error('Error in PUT /services/:id:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.delete('/services/:id', authenticateToken, async (req: any, res) => {
  const { id } = req.params;
  try {
    console.log('=== DELETE /services/:id endpoint called ===');
    console.log('Service ID:', id);
    
    await prisma.service.delete({
      where: { id },
    });
    console.log('Service deleted successfully');
    res.status(204).send();
  } catch (error) {
    console.error('Error in DELETE /services/:id:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;