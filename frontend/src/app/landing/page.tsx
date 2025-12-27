'use client';

import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Stack,
} from '@mui/material';
import {
  Dashboard,
  Task,
  Folder,
  BarChart,
  Security,
  Speed,
  Group,
  CheckCircle,
  ArrowForward,
  Bolt,
} from '@mui/icons-material';
import Link from 'next/link';
import { Footer } from '@/components/Footer';

const features = [
  {
    icon: <Dashboard />,
    title: 'Dashboard Intuitivo',
    description: 'Vista general de todas tus tareas, estadísticas y métricas en un solo lugar.',
    color: '#0d9488',
  },
  {
    icon: <Task />,
    title: 'Gestión de Tareas',
    description: 'Crea, edita y organiza tus tareas con estados, prioridades y fechas de vencimiento.',
    color: '#f97316',
  },
  {
    icon: <Folder />,
    title: 'Categorías',
    description: 'Organiza tus tareas en categorías personalizadas con colores únicos.',
    color: '#0ea5e9',
  },
  {
    icon: <BarChart />,
    title: 'Estadísticas Avanzadas',
    description: 'Analiza tu productividad con gráficos y métricas detalladas de tu desempeño.',
    color: '#8b5cf6',
  },
  {
    icon: <Security />,
    title: 'Seguridad Garantizada',
    description: 'Tus datos están protegidos con autenticación segura y encriptación.',
    color: '#e11d48',
  },
  {
    icon: <Speed />,
    title: 'Alto Rendimiento',
    description: 'Sistema rápido y eficiente diseñado para manejar miles de tareas sin problemas.',
    color: '#22c55e',
  },
];

const benefits = [
  'Organización completa de tareas y proyectos',
  'Seguimiento de progreso en tiempo real',
  'Filtros y búsqueda avanzada',
  'Categorías personalizables',
  'Interfaz moderna y fácil de usar',
  'Acceso desde cualquier dispositivo',
];

const steps = [
  {
    number: '1',
    title: 'Crea tu cuenta',
    description: 'Regístrate de forma rápida y sencilla con tu email y usuario.',
    color: '#0d9488',
  },
  {
    number: '2',
    title: 'Organiza tus tareas',
    description: 'Crea categorías y comienza a organizar tus tareas.',
    color: '#f97316',
  },
  {
    number: '3',
    title: 'Gestiona y realiza seguimiento',
    description: 'Mantén el control de todo con nuestro dashboard intuitivo.',
    color: '#0ea5e9',
  },
];

export default function LandingPage() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Hero Section */}
      <Box
        sx={{
          position: 'relative',
          background: 'linear-gradient(135deg, #f8fafb 0%, #f1f5f9 50%, #f8fafb 100%)',
          pt: { xs: 10, md: 14 },
          pb: { xs: 8, md: 12 },
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `
              radial-gradient(circle at 20% 30%, rgba(13, 148, 136, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 80% 70%, rgba(249, 115, 22, 0.08) 0%, transparent 50%),
              radial-gradient(circle at 50% 90%, rgba(14, 165, 233, 0.06) 0%, transparent 40%)
            `,
            pointerEvents: 'none',
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: `
              repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(13, 148, 136, 0.015) 35px, rgba(13, 148, 136, 0.015) 70px)
            `,
            pointerEvents: 'none',
          },
        }}
      >
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Box sx={{ textAlign: 'center', maxWidth: 800, mx: 'auto' }}>
            {/* Badge */}
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                px: 2,
                py: 0.75,
                borderRadius: 3,
                bgcolor: 'rgba(13, 148, 136, 0.1)',
                border: '1px solid rgba(13, 148, 136, 0.2)',
                mb: 3,
                animation: 'fadeInUp 0.5s ease-out',
              }}
            >
              <Bolt sx={{ fontSize: 18, color: 'primary.main' }} />
              <Typography variant="body2" sx={{ fontWeight: 600, color: 'primary.main' }}>
                Productividad simplificada
              </Typography>
            </Box>

            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '2.75rem', md: '4.25rem' },
                fontWeight: 800,
                mb: 2,
                background: 'linear-gradient(135deg, #0d9488 0%, #0f766e 50%, #115e59 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                lineHeight: 1.1,
                animation: 'fadeInUp 0.5s ease-out 0.1s both',
              }}
            >
              Task Manager
            </Typography>
            <Typography
              variant="h5"
              sx={{
                color: 'text.secondary',
                mb: 3,
                fontSize: { xs: '1.1rem', md: '1.4rem' },
                fontWeight: 400,
                animation: 'fadeInUp 0.5s ease-out 0.2s both',
              }}
            >
              Sistema completo de gestión de tareas diseñado para maximizar tu productividad
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: 'text.secondary',
                mb: 4,
                fontSize: { xs: '1rem', md: '1.125rem' },
                maxWidth: 600,
                mx: 'auto',
                animation: 'fadeInUp 0.5s ease-out 0.3s both',
              }}
            >
              Organiza, prioriza y completa tus tareas de manera eficiente con una interfaz moderna y fácil de usar.
            </Typography>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={2}
              justifyContent="center"
              sx={{ animation: 'fadeInUp 0.5s ease-out 0.4s both' }}
            >
              <Button
                component={Link}
                href="/register"
                variant="contained"
                size="large"
                endIcon={<ArrowForward />}
                sx={{
                  px: 4,
                  py: 1.5,
                  fontSize: '1.1rem',
                  borderRadius: 3,
                }}
              >
                Comenzar Gratis
              </Button>
              <Button
                component={Link}
                href="/login"
                variant="outlined"
                size="large"
                sx={{
                  px: 4,
                  py: 1.5,
                  fontSize: '1.1rem',
                  borderRadius: 3,
                }}
              >
                Iniciar Sesión
              </Button>
            </Stack>
          </Box>
        </Container>
      </Box>

      {/* Features Section */}
      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.paper' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography
              variant="h2"
              sx={{
                mb: 2,
                fontSize: { xs: '2rem', md: '2.5rem' },
              }}
            >
              Características Principales
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
              Todo lo que necesitas para gestionar tus tareas de manera eficiente
            </Typography>
          </Box>
          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    transition: 'all 0.3s',
                    border: '1px solid',
                    borderColor: 'divider',
                    animation: `fadeInUp 0.5s ease-out ${index * 100}ms both`,
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: `0 16px 40px ${feature.color}15`,
                      borderColor: feature.color,
                    },
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Box
                      sx={{
                        width: 56,
                        height: 56,
                        borderRadius: 3,
                        bgcolor: `${feature.color}15`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 2,
                        color: feature.color,
                        '& svg': { fontSize: 28 },
                      }}
                    >
                      {feature.icon}
                    </Box>
                    <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Benefits Section */}
      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography
                variant="h2"
                sx={{
                  mb: 3,
                  fontSize: { xs: '2rem', md: '2.5rem' },
                }}
              >
                ¿Por qué elegir Task Manager?
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                Nuestro sistema está diseñado pensando en ti, con todas las herramientas necesarias para mantenerte
                organizado y productivo.
              </Typography>
              <Stack spacing={2}>
                {benefits.map((benefit, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                      animation: `fadeInUp 0.4s ease-out ${index * 80}ms both`,
                    }}
                  >
                    <Box
                      sx={{
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        bgcolor: 'rgba(13, 148, 136, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <CheckCircle sx={{ fontSize: 16, color: 'primary.main' }} />
                    </Box>
                    <Typography variant="body1" color="text.secondary">
                      {benefit}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  p: 5,
                  borderRadius: 4,
                  background: 'linear-gradient(135deg, #0d9488 0%, #0f766e 100%)',
                  color: 'white',
                  textAlign: 'center',
                  boxShadow: '0 20px 40px rgba(13, 148, 136, 0.3)',
                  position: 'relative',
                  overflow: 'hidden',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'radial-gradient(circle at 30% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)',
                    pointerEvents: 'none',
                  },
                }}
              >
                <Group sx={{ fontSize: 80, mb: 2, opacity: 0.9 }} />
                <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
                  Diseñado para Equipos
                </Typography>
                <Typography variant="body1" sx={{ opacity: 0.9 }}>
                  Gestiona proyectos individuales o colaborativos con facilidad
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* How It Works Section */}
      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.paper' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography
              variant="h2"
              sx={{
                mb: 2,
                fontSize: { xs: '2rem', md: '2.5rem' },
              }}
            >
              ¿Cómo Funciona?
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
              Comienza a usar Task Manager en solo 3 sencillos pasos
            </Typography>
          </Box>
          <Grid container spacing={4}>
            {steps.map((step, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Box
                  sx={{
                    textAlign: 'center',
                    animation: `fadeInUp 0.5s ease-out ${index * 150}ms both`,
                  }}
                >
                  <Box
                    sx={{
                      width: 80,
                      height: 80,
                      borderRadius: '50%',
                      background: `linear-gradient(135deg, ${step.color} 0%, ${step.color}dd 100%)`,
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '2rem',
                      fontWeight: 700,
                      mx: 'auto',
                      mb: 3,
                      boxShadow: `0 8px 24px ${step.color}40`,
                    }}
                  >
                    {step.number}
                  </Box>
                  <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
                    {step.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {step.description}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box
        sx={{
          py: { xs: 10, md: 14 },
          background: 'linear-gradient(135deg, #0d9488 0%, #0f766e 50%, #115e59 100%)',
          color: 'white',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `
              radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 40%),
              radial-gradient(circle at 80% 30%, rgba(255,255,255,0.08) 0%, transparent 40%)
            `,
            pointerEvents: 'none',
          },
        }}
      >
        <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
          <Typography
            variant="h3"
            sx={{
              mb: 2,
              fontWeight: 700,
              fontSize: { xs: '1.75rem', md: '2.5rem' },
              color: '#ffffff !important',
            }}
          >
            ¿Listo para mejorar tu productividad?
          </Typography>
          <Typography
            variant="h6"
            sx={{
              mb: 4,
              fontWeight: 400,
              fontSize: { xs: '1rem', md: '1.25rem' },
              color: 'rgba(255, 255, 255, 0.95) !important',
            }}
          >
            Únete a Task Manager hoy y comienza a gestionar tus tareas de manera eficiente
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
            <Button
              component={Link}
              href="/register"
              variant="contained"
              size="large"
              endIcon={<ArrowForward sx={{ color: '#0f766e' }} />}
              sx={{
                px: 4,
                py: 1.5,
                fontSize: '1.1rem',
                borderRadius: 3,
                background: '#ffffff !important',
                backgroundColor: '#ffffff !important',
                color: '#0f766e !important',
                fontWeight: 700,
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.2)',
                border: 'none',
                '& .MuiButton-endIcon': {
                  color: '#0f766e',
                },
                '&:hover': {
                  background: '#f0fdfa !important',
                  backgroundColor: '#f0fdfa !important',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
                  transform: 'translateY(-2px)',
                  color: '#115e59 !important',
                },
              }}
            >
              Crear Cuenta Gratis
            </Button>
            <Button
              component={Link}
              href="/login"
              variant="outlined"
              size="large"
              sx={{
                px: 4,
                py: 1.5,
                fontSize: '1.1rem',
                borderRadius: 3,
                borderColor: 'rgba(255,255,255,0.7) !important',
                borderWidth: '2px',
                color: 'white !important',
                fontWeight: 600,
                background: 'transparent !important',
                '&:hover': {
                  borderColor: 'white !important',
                  bgcolor: 'rgba(255, 255, 255, 0.15) !important',
                  background: 'rgba(255, 255, 255, 0.15) !important',
                },
              }}
            >
              Ya tengo cuenta
            </Button>
          </Stack>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}
