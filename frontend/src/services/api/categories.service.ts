import axiosInstance from '@/lib/axios';
import {
  Category,
  CreateCategoryData,
  UpdateCategoryData,
} from '@/types';

/**
 * Servicio de categorías
 */

export const categoriesService = {
  /**
   * Obtiene todas las categorías del usuario
   */
  async getCategories(includeInactive = false): Promise<Category[]> {
    try {
      const response = await axiosInstance.get<Category[]>('/categories', {
        params: { includeInactive },
      });
      return response.data;
    } catch (error) {
      console.error('CategoriesService - Error in getCategories:', error);
      throw error;
    }
  },

  /**
   * Obtiene una categoría por ID
   */
  async getCategory(id: string): Promise<Category> {
    const response = await axiosInstance.get<Category>(`/categories/${id}`);
    return response.data;
  },

  /**
   * Crea una nueva categoría
   */
  async createCategory(data: CreateCategoryData): Promise<Category> {
    const response = await axiosInstance.post<Category>('/categories', data);
    return response.data;
  },

  /**
   * Actualiza una categoría
   */
  async updateCategory(id: string, data: UpdateCategoryData): Promise<Category> {
    const response = await axiosInstance.patch<Category>(`/categories/${id}`, data);
    return response.data;
  },

  /**
   * Elimina (desactiva) una categoría
   */
  async deleteCategory(id: string): Promise<void> {
    await axiosInstance.delete(`/categories/${id}`);
  },

  /**
   * Elimina permanentemente una categoría
   */
  async hardDeleteCategory(id: string): Promise<void> {
    await axiosInstance.delete(`/categories/${id}/permanent`);
  },

  /**
   * Crea las categorías por defecto para el usuario
   */
  async createDefaultCategories(): Promise<Category[]> {
    const response = await axiosInstance.post<Category[]>('/categories/defaults');
    return response.data;
  },
};

