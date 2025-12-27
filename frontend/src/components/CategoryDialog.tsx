'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Typography,
  IconButton,
  Grid,
} from '@mui/material';
import { Close } from '@mui/icons-material';
import { categoriesService } from '@/services/api/categories.service';
import { Category, CreateCategoryData } from '@/types';
import toast from 'react-hot-toast';

interface CategoryDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSaved: () => void;
  category?: Category | null; // Si se pasa, es modo edición
}

// Colores predefinidos para elegir
const PRESET_COLORS = [
  '#ef4444', // Rojo
  '#f97316', // Naranja
  '#f59e0b', // Ámbar
  '#eab308', // Amarillo
  '#84cc16', // Lima
  '#22c55e', // Verde
  '#10b981', // Esmeralda
  '#14b8a6', // Teal
  '#06b6d4', // Cyan
  '#0ea5e9', // Celeste
  '#3b82f6', // Azul
  '#6366f1', // Índigo
  '#8b5cf6', // Violeta
  '#a855f7', // Púrpura
  '#d946ef', // Fucsia
  '#ec4899', // Rosa
  '#6b7280', // Gris
  '#1f2937', // Gris oscuro
];

export function CategoryDialog({ isOpen, onClose, onSaved, category }: CategoryDialogProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<CreateCategoryData>({
    name: '',
    description: '',
    color: '#3b82f6',
    icon: 'folder',
  });

  // Cargar datos si es modo edición
  useEffect(() => {
    if (category) {
      setFormData({
        name: category.name,
        description: category.description || '',
        color: category.color,
        icon: category.icon,
      });
    } else {
      resetForm();
    }
  }, [category, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      toast.error('El nombre es requerido');
      return;
    }

    setLoading(true);
    try {
      if (category) {
        // Modo edición
        await categoriesService.updateCategory(category.id, formData);
        toast.success('Categoría actualizada exitosamente');
      } else {
        // Modo creación
        await categoriesService.createCategory(formData);
        toast.success('Categoría creada exitosamente');
      }
      resetForm();
      onSaved();
      onClose();
    } catch (error: any) {
      console.error('Error saving category:', error);
      const message = error.response?.data?.message || 'Error al guardar la categoría';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      color: '#3b82f6',
      icon: 'folder',
    });
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <Dialog
      open={isOpen}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
        },
      }}
    >
      <form onSubmit={handleSubmit}>
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: 'primary.main' }}>
              {category ? 'Editar Categoría' : 'Nueva Categoría'}
            </Typography>
            <IconButton onClick={handleClose} size="small">
              <Close />
            </IconButton>
          </Box>
        </DialogTitle>

        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 2 }}>
            {/* Vista previa */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                p: 2,
                borderRadius: 2,
                backgroundColor: `${formData.color}15`,
                border: `2px solid ${formData.color}40`,
              }}
            >
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  backgroundColor: formData.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: 600,
                  fontSize: '1.2rem',
                }}
              >
                {formData.name ? formData.name.charAt(0).toUpperCase() : '?'}
              </Box>
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, color: formData.color }}>
                  {formData.name || 'Nombre de la categoría'}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Vista previa
                </Typography>
              </Box>
            </Box>

            <TextField
              fullWidth
              label="Nombre"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Ej: Proyectos, Reuniones, Compras..."
              required
              autoFocus
              inputProps={{ maxLength: 100 }}
            />

            <TextField
              fullWidth
              label="Descripción (opcional)"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Descripción breve de la categoría..."
              multiline
              rows={2}
              inputProps={{ maxLength: 500 }}
            />

            {/* Selector de color */}
            <Box>
              <Typography variant="subtitle2" sx={{ mb: 1.5, fontWeight: 600 }}>
                Color
              </Typography>
              <Grid container spacing={1}>
                {PRESET_COLORS.map((color) => (
                  <Grid item key={color}>
                    <Box
                      onClick={() => setFormData({ ...formData, color })}
                      sx={{
                        width: 36,
                        height: 36,
                        borderRadius: '50%',
                        backgroundColor: color,
                        cursor: 'pointer',
                        border: formData.color === color ? '3px solid' : '2px solid transparent',
                        borderColor: formData.color === color ? 'primary.main' : 'transparent',
                        boxShadow: formData.color === color ? '0 0 0 2px white' : 'none',
                        transition: 'all 0.2s',
                        '&:hover': {
                          transform: 'scale(1.1)',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                        },
                      }}
                    />
                  </Grid>
                ))}
              </Grid>
              {/* Input de color personalizado */}
              <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography variant="caption" color="text.secondary">
                  O elige un color personalizado:
                </Typography>
                <input
                  type="color"
                  value={formData.color}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                  style={{
                    width: 40,
                    height: 30,
                    border: 'none',
                    borderRadius: 4,
                    cursor: 'pointer',
                  }}
                />
                <Typography variant="caption" sx={{ fontFamily: 'monospace' }}>
                  {formData.color}
                </Typography>
              </Box>
            </Box>
          </Box>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={handleClose} variant="outlined" disabled={loading}>
            Cancelar
          </Button>
          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? 'Guardando...' : category ? 'Guardar Cambios' : 'Crear Categoría'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

