'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Box,
  Container,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  Chip,
  CircularProgress,
  Paper,
  Skeleton,
} from '@mui/material';
import {
  Add,
  Warning,
  Schedule,
  CheckCircle,
  PlayCircle,
  Assignment,
  TrendingUp,
  AccessTime,
  DoneAll,
} from '@mui/icons-material';
import { DashboardLayout } from '@/components/DashboardLayout';
import { CreateTaskDialog } from '@/components/CreateTaskDialog';
import { tasksService } from '@/services/api/tasks.service';
import { statisticsService } from '@/services/api/statistics.service';
import { Task, TaskStatus, TaskPriority, GeneralStats } from '@/types';
import toast from 'react-hot-toast';

// Stat card config
const statCards = [
  {
    key: 'totalTasks',
    label: 'Total de Tareas',
    icon: Assignment,
    color: '#0d9488',
    bgColor: 'rgba(13, 148, 136, 0.1)',
  },
  {
    key: 'completedTasks',
    label: 'Completadas',
    icon: DoneAll,
    color: '#22c55e',
    bgColor: 'rgba(34, 197, 94, 0.1)',
  },
  {
    key: 'pendingTasks',
    label: 'Pendientes',
    icon: AccessTime,
    color: '#eab308',
    bgColor: 'rgba(234, 179, 8, 0.1)',
  },
  {
    key: 'completionRate',
    label: 'Tasa de Completación',
    icon: TrendingUp,
    color: '#0ea5e9',
    bgColor: 'rgba(14, 165, 233, 0.1)',
    isPercent: true,
  },
];

export default function DashboardPage() {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [stats, setStats] = useState<GeneralStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [upcomingTasks, setUpcomingTasks] = useState<Task[]>([]);
  const [overdueTasks, setOverdueTasks] = useState<Task[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [tasksRes, statsRes, upcomingRes, overdueRes] = await Promise.all([
        tasksService.getTasks({ limit: 6 }),
        statisticsService.getGeneralStats(),
        tasksService.getUpcoming(7),
        tasksService.getOverdue(),
      ]);
      setTasks(tasksRes.tasks);
      setStats(statsRes);
      setUpcomingTasks(upcomingRes);
      setOverdueTasks(overdueRes);
    } catch (error: any) {
      toast.error('Error al cargar los datos');
    } finally {
      setLoading(false);
    }
  };

  const handleTaskCreated = () => {
    loadData();
  };

  const getStatusLabel = (status: TaskStatus) => {
    const labels: Record<TaskStatus, string> = {
      [TaskStatus.PENDING]: 'Pendiente',
      [TaskStatus.IN_PROGRESS]: 'En Progreso',
      [TaskStatus.COMPLETED]: 'Completada',
    };
    return labels[status];
  };

  const getStatusIcon = (status: TaskStatus) => {
    const icons: Record<TaskStatus, React.ReactElement> = {
      [TaskStatus.PENDING]: <Schedule sx={{ fontSize: '0.875rem' }} />,
      [TaskStatus.IN_PROGRESS]: <PlayCircle sx={{ fontSize: '0.875rem' }} />,
      [TaskStatus.COMPLETED]: <CheckCircle sx={{ fontSize: '0.875rem' }} />,
    };
    return icons[status];
  };

  const getStatusColor = (status: TaskStatus) => {
    const colors: Record<TaskStatus, string> = {
      [TaskStatus.PENDING]: '#eab308',
      [TaskStatus.IN_PROGRESS]: '#0ea5e9',
      [TaskStatus.COMPLETED]: '#22c55e',
    };
    return colors[status];
  };

  const getPriorityLabel = (priority: TaskPriority) => {
    const labels: Record<TaskPriority, string> = {
      [TaskPriority.LOW]: 'Baja',
      [TaskPriority.MEDIUM]: 'Media',
      [TaskPriority.HIGH]: 'Alta',
    };
    return labels[priority];
  };

  const getPriorityColor = (priority: TaskPriority) => {
    const colors: Record<TaskPriority, { backgroundColor: string; color: string; border?: string }> = {
      [TaskPriority.LOW]: {
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        color: '#16a34a',
        border: '1px solid rgba(34, 197, 94, 0.2)',
      },
      [TaskPriority.MEDIUM]: {
        backgroundColor: 'rgba(234, 179, 8, 0.1)',
        color: '#ca8a04',
        border: '1px solid rgba(234, 179, 8, 0.2)',
      },
      [TaskPriority.HIGH]: {
        backgroundColor: 'rgba(225, 29, 72, 0.1)',
        color: '#be123c',
        border: '1px solid rgba(225, 29, 72, 0.2)',
      },
    };
    return colors[priority];
  };

  const getStatValue = (key: string) => {
    if (!stats) return 0;
    const value = stats[key as keyof GeneralStats];
    if (key === 'completionRate') {
      return typeof value === 'number' ? `${Math.round(value)}%` : '0%';
    }
    return value || 0;
  };

  // Skeleton loader for stat cards
  const StatCardSkeleton = ({ delay }: { delay: number }) => (
    <Card
      sx={{
        animation: 'fadeInUp 0.5s ease-out both',
        animationDelay: `${delay}ms`,
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Skeleton variant="circular" width={48} height={48} />
          <Box sx={{ flex: 1 }}>
            <Skeleton variant="text" width="60%" height={20} />
            <Skeleton variant="text" width="40%" height={36} />
          </Box>
        </Box>
      </CardContent>
    </Card>
  );

  return (
    <DashboardLayout>
      <Container maxWidth="xl">
        {/* Header */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 4,
            animation: 'fadeInUp 0.4s ease-out',
          }}
        >
          <Box>
            <Typography variant="h4" component="h1" sx={{ fontWeight: 700, color: 'primary.main', mb: 0.5 }}>
              Dashboard
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Bienvenido, gestiona tus tareas de manera eficiente
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => setIsCreateDialogOpen(true)}
            sx={{
              px: 3,
              py: 1.2,
            }}
          >
            Nueva Tarea
          </Button>
        </Box>

        {/* Stats Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {loading
            ? statCards.map((_, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <StatCardSkeleton delay={index * 100} />
                </Grid>
              ))
            : statCards.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <Grid item xs={12} sm={6} md={3} key={stat.key}>
                    <Card
                      sx={{
                        animation: 'fadeInUp 0.5s ease-out both',
                        animationDelay: `${index * 100}ms`,
                        transition: 'transform 0.2s ease',
                        '&:hover': {
                          transform: 'translateY(-4px)',
                        },
                      }}
                    >
                      <CardContent sx={{ p: 3 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Box
                            sx={{
                              width: 48,
                              height: 48,
                              borderRadius: '12px',
                              backgroundColor: stat.bgColor,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <Icon sx={{ fontSize: 24, color: stat.color }} />
                          </Box>
                          <Box>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                              {stat.label}
                            </Typography>
                            <Typography variant="h4" sx={{ fontWeight: 700, color: stat.color }}>
                              {getStatValue(stat.key)}
                            </Typography>
                          </Box>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                );
              })}
        </Grid>

        {/* Alerts Section */}
        {!loading && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, mb: 4 }}>
            {/* Overdue Tasks Alert */}
            {overdueTasks.length > 0 && (
              <Paper
                sx={{
                  p: 3,
                  border: '1px solid',
                  borderColor: 'error.main',
                  borderRadius: 3,
                  bgcolor: 'rgba(225, 29, 72, 0.05)',
                  animation: 'fadeInUp 0.5s ease-out both',
                  animationDelay: '400ms',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                  <Box
                    sx={{
                      width: 36,
                      height: 36,
                      borderRadius: '10px',
                      bgcolor: 'rgba(225, 29, 72, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Warning sx={{ color: 'error.main', fontSize: 20 }} />
                  </Box>
                  <Typography variant="h6" sx={{ color: 'error.main', fontWeight: 600 }}>
                    Tareas Vencidas ({overdueTasks.length})
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  {overdueTasks.slice(0, 3).map((task) => (
                    <Link key={task.id} href={`/tasks/${task.id}`} style={{ textDecoration: 'none' }}>
                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          p: 1.5,
                          borderRadius: 2,
                          bgcolor: 'rgba(255, 255, 255, 0.6)',
                          cursor: 'pointer',
                          transition: 'all 0.2s',
                          '&:hover': {
                            bgcolor: 'rgba(255, 255, 255, 0.9)',
                          },
                        }}
                      >
                        <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.primary' }}>
                          {task.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {task.dueDate && new Date(task.dueDate).toLocaleDateString()}
                        </Typography>
                      </Box>
                    </Link>
                  ))}
                  {overdueTasks.length > 3 && (
                    <Link href="/tasks?filter=overdue" style={{ textDecoration: 'none' }}>
                      <Button size="small" sx={{ mt: 1, color: 'error.main' }}>
                        Ver todas las tareas vencidas →
                      </Button>
                    </Link>
                  )}
                </Box>
              </Paper>
            )}

            {/* Upcoming Tasks Alert */}
            {upcomingTasks.length > 0 && (
              <Paper
                sx={{
                  p: 3,
                  border: '1px solid',
                  borderColor: 'warning.main',
                  borderRadius: 3,
                  bgcolor: 'rgba(234, 179, 8, 0.05)',
                  animation: 'fadeInUp 0.5s ease-out both',
                  animationDelay: '500ms',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                  <Box
                    sx={{
                      width: 36,
                      height: 36,
                      borderRadius: '10px',
                      bgcolor: 'rgba(234, 179, 8, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Schedule sx={{ color: 'warning.main', fontSize: 20 }} />
                  </Box>
                  <Typography variant="h6" sx={{ color: 'warning.dark', fontWeight: 600 }}>
                    Próximas a Vencer ({upcomingTasks.length})
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  {upcomingTasks.slice(0, 3).map((task) => (
                    <Link key={task.id} href={`/tasks/${task.id}`} style={{ textDecoration: 'none' }}>
                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          p: 1.5,
                          borderRadius: 2,
                          bgcolor: 'rgba(255, 255, 255, 0.6)',
                          cursor: 'pointer',
                          transition: 'all 0.2s',
                          '&:hover': {
                            bgcolor: 'rgba(255, 255, 255, 0.9)',
                          },
                        }}
                      >
                        <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.primary' }}>
                          {task.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {task.dueDate && new Date(task.dueDate).toLocaleDateString()}
                        </Typography>
                      </Box>
                    </Link>
                  ))}
                  {upcomingTasks.length > 3 && (
                    <Link href="/tasks?filter=upcoming" style={{ textDecoration: 'none' }}>
                      <Button size="small" sx={{ mt: 1, color: 'warning.dark' }}>
                        Ver todas las próximas tareas →
                      </Button>
                    </Link>
                  )}
                </Box>
              </Paper>
            )}
          </Box>
        )}

        {/* Recent Tasks Section */}
        <Box sx={{ mt: 4 }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 3,
              animation: 'fadeInUp 0.5s ease-out both',
              animationDelay: '600ms',
            }}
          >
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 600, color: 'text.primary' }}>
                Tareas Recientes
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Tus últimas tareas creadas
              </Typography>
            </Box>
            <Link href="/tasks" style={{ textDecoration: 'none' }}>
              <Button variant="outlined" size="small">
                Ver todas →
              </Button>
            </Link>
          </Box>

          {loading ? (
            <Grid container spacing={3}>
              {[0, 1, 2].map((index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Card>
                    <CardContent>
                      <Skeleton variant="text" width="70%" height={28} />
                      <Skeleton variant="text" width="100%" />
                      <Skeleton variant="text" width="60%" />
                      <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                        <Skeleton variant="rounded" width={80} height={24} />
                        <Skeleton variant="rounded" width={60} height={24} />
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          ) : tasks.length === 0 ? (
            <Card
              sx={{
                animation: 'fadeInUp 0.5s ease-out both',
                animationDelay: '700ms',
              }}
            >
              <CardContent sx={{ textAlign: 'center', py: 8 }}>
                <Box
                  sx={{
                    width: 80,
                    height: 80,
                    borderRadius: '20px',
                    bgcolor: 'rgba(13, 148, 136, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 3,
                  }}
                >
                  <Assignment sx={{ fontSize: 40, color: 'primary.main' }} />
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 1, color: 'text.primary' }}>
                  No tienes tareas aún
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3, maxWidth: 400, mx: 'auto' }}>
                  Comienza a organizar tu trabajo creando tu primera tarea. Es fácil y rápido.
                </Typography>
                <Button variant="contained" size="large" onClick={() => setIsCreateDialogOpen(true)} startIcon={<Add />}>
                  Crear tu primera tarea
                </Button>
              </CardContent>
            </Card>
          ) : (
            <Grid container spacing={3}>
              {tasks.map((task, index) => (
                <Grid item xs={12} sm={6} md={4} key={task.id}>
                  <Link href={`/tasks/${task.id}`} style={{ textDecoration: 'none' }}>
                    <Card
                      sx={{
                        height: '100%',
                        cursor: 'pointer',
                        animation: 'fadeInUp 0.5s ease-out both',
                        animationDelay: `${700 + index * 100}ms`,
                        transition: 'all 0.3s',
                        '&:hover': {
                          transform: 'translateY(-6px)',
                          borderColor: 'primary.main',
                          boxShadow: '0 8px 30px rgba(13, 148, 136, 0.15)',
                        },
                      }}
                    >
                      <CardContent>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
                          <Typography
                            variant="h6"
                            sx={{
                              fontWeight: 600,
                              color: 'text.primary',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                              flex: 1,
                              mr: 1,
                            }}
                          >
                            {task.title}
                          </Typography>
                          <Chip
                            label={getPriorityLabel(task.priority)}
                            sx={{
                              ...getPriorityColor(task.priority),
                              fontWeight: 600,
                              fontSize: '0.7rem',
                              height: 24,
                              '& .MuiChip-label': {
                                padding: '0 8px',
                              },
                            }}
                            size="small"
                          />
                        </Box>
                        {task.description && (
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{
                              mb: 2,
                              display: '-webkit-box',
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden',
                              minHeight: 40,
                            }}
                          >
                            {task.description}
                          </Typography>
                        )}
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Chip
                            icon={getStatusIcon(task.status)}
                            label={getStatusLabel(task.status)}
                            size="small"
                            variant="outlined"
                            sx={{
                              borderColor: getStatusColor(task.status),
                              color: getStatusColor(task.status),
                              '& .MuiChip-icon': {
                                color: getStatusColor(task.status),
                              },
                            }}
                          />
                          {task.dueDate && (
                            <Typography variant="caption" color="text.secondary">
                              {new Date(task.dueDate).toLocaleDateString()}
                            </Typography>
                          )}
                        </Box>
                      </CardContent>
                    </Card>
                  </Link>
                </Grid>
              ))}
            </Grid>
          )}
        </Box>

        <CreateTaskDialog
          isOpen={isCreateDialogOpen}
          onClose={() => setIsCreateDialogOpen(false)}
          onTaskCreated={handleTaskCreated}
        />
      </Container>
    </DashboardLayout>
  );
}
