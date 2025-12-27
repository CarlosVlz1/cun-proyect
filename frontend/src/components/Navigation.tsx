'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import {
  AppBar,
  Toolbar,
  Button,
  Box,
  Container,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  useMediaQuery,
  useTheme,
  Typography,
} from '@mui/material';
import {
  Dashboard,
  Task,
  BarChart,
  Person,
  Category,
  Menu as MenuIcon,
  Close,
  Logout,
} from '@mui/icons-material';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: Dashboard },
  { name: 'Tareas', href: '/tasks', icon: Task },
  { name: 'Categorías', href: '/categories', icon: Category },
  { name: 'Estadísticas', href: '/statistics', icon: BarChart },
  { name: 'Perfil', href: '/profile', icon: Person },
];

export function Navigation() {
  const pathname = usePathname();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggleDrawer = (open: boolean) => () => {
    setDrawerOpen(open);
  };

  const handleLogout = () => {
    signOut({ callbackUrl: '/landing' });
  };

  // Drawer content for mobile
  const drawerContent = (
    <Box
      sx={{
        width: 280,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.paper',
      }}
      role="presentation"
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          p: 2,
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            background: 'linear-gradient(135deg, #0d9488, #0f766e)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Task Manager
        </Typography>
        <IconButton onClick={toggleDrawer(false)} size="small">
          <Close />
        </IconButton>
      </Box>

      <List sx={{ flex: 1, py: 2 }}>
        {navigation.map((item) => {
          const isActive = pathname === item.href || pathname?.startsWith(item.href + '/');
          const Icon = item.icon;
          return (
            <ListItem key={item.name} disablePadding>
              <ListItemButton
                component={Link}
                href={item.href}
                onClick={toggleDrawer(false)}
                sx={{
                  mx: 1.5,
                  borderRadius: 2,
                  mb: 0.5,
                  backgroundColor: isActive ? 'rgba(13, 148, 136, 0.1)' : 'transparent',
                  color: isActive ? 'primary.main' : 'text.secondary',
                  '&:hover': {
                    backgroundColor: 'rgba(13, 148, 136, 0.08)',
                    color: 'primary.main',
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 40,
                    color: isActive ? 'primary.main' : 'text.secondary',
                  }}
                >
                  <Icon />
                </ListItemIcon>
                <ListItemText
                  primary={item.name}
                  primaryTypographyProps={{
                    fontWeight: isActive ? 600 : 500,
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Divider />
      <Box sx={{ p: 2 }}>
        <Button
          fullWidth
          variant="outlined"
          color="error"
          startIcon={<Logout />}
          onClick={handleLogout}
          sx={{
            borderRadius: 2,
            py: 1.2,
          }}
        >
          Cerrar Sesión
        </Button>
      </Box>
    </Box>
  );

  return (
    <>
      <AppBar position="sticky" sx={{ mb: 2, color: 'text.primary' }}>
        <Container maxWidth="xl">
          <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 0 }, minHeight: { xs: 64 } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, md: 4 } }}>
              <Link href="/dashboard" style={{ textDecoration: 'none' }}>
                <Box
                  sx={{
                    fontSize: { xs: '1.1rem', md: '1.25rem' },
                    fontWeight: 700,
                    background: 'linear-gradient(135deg, #0d9488, #0f766e)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    cursor: 'pointer',
                    transition: 'opacity 0.2s',
                    '&:hover': {
                      opacity: 0.8,
                    },
                  }}
                >
                  Task Manager
                </Box>
              </Link>

              {/* Desktop Navigation */}
              {!isMobile && (
                <Box sx={{ display: 'flex', gap: 0.5 }}>
                  {navigation.map((item) => {
                    const isActive = pathname === item.href || pathname?.startsWith(item.href + '/');
                    const Icon = item.icon;
                    return (
                      <Link key={item.name} href={item.href} style={{ textDecoration: 'none' }}>
                        <Button
                          startIcon={<Icon sx={{ fontSize: '1.1rem' }} />}
                          sx={{
                            color: isActive ? 'primary.main' : 'text.secondary',
                            backgroundColor: isActive ? 'rgba(13, 148, 136, 0.1)' : 'transparent',
                            border: isActive ? '1px solid rgba(13, 148, 136, 0.2)' : '1px solid transparent',
                            borderRadius: 2,
                            px: 2,
                            py: 0.75,
                            fontWeight: isActive ? 600 : 500,
                            fontSize: '0.875rem',
                            '&:hover': {
                              backgroundColor: 'rgba(13, 148, 136, 0.08)',
                              color: 'primary.main',
                              transform: 'none',
                            },
                          }}
                        >
                          {item.name}
                        </Button>
                      </Link>
                    );
                  })}
                </Box>
              )}
            </Box>

            {/* Desktop Logout Button */}
            {!isMobile && (
              <Button
                variant="outlined"
                onClick={handleLogout}
                size="small"
                startIcon={<Logout sx={{ fontSize: '1rem' }} />}
                sx={{
                  borderRadius: 2,
                  px: 2,
                }}
              >
                Cerrar Sesión
              </Button>
            )}

            {/* Mobile Menu Button */}
            {isMobile && (
              <IconButton
                onClick={toggleDrawer(true)}
                sx={{
                  color: 'primary.main',
                  bgcolor: 'rgba(13, 148, 136, 0.08)',
                  '&:hover': {
                    bgcolor: 'rgba(13, 148, 136, 0.12)',
                  },
                }}
              >
                <MenuIcon />
              </IconButton>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={toggleDrawer(false)}
        PaperProps={{
          sx: {
            borderTopLeftRadius: 16,
            borderBottomLeftRadius: 16,
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
}
