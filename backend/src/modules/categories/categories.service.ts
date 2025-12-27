import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Logger,
  ForbiddenException,
  ConflictException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Category, CategoryDocument } from './schemas/category.schema';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoriesService {
  private readonly logger = new Logger(CategoriesService.name);

  constructor(
    @InjectModel(Category.name) private categoryModel: Model<CategoryDocument>,
  ) {}

  /**
   * Crea una nueva categoría
   */
  async create(userId: string, createCategoryDto: CreateCategoryDto): Promise<Category> {
    try {
      // Verificar si ya existe una categoría con el mismo nombre para este usuario
      const existingCategory = await this.categoryModel.findOne({
        user: new Types.ObjectId(userId),
        name: { $regex: new RegExp(`^${createCategoryDto.name}$`, 'i') },
      });

      if (existingCategory) {
        throw new ConflictException('Ya existe una categoría con este nombre');
      }

      const categoryData = {
        ...createCategoryDto,
        user: new Types.ObjectId(userId),
      };

      const category = new this.categoryModel(categoryData);
      const savedCategory = await category.save();

      this.logger.log(`Categoría creada: ${savedCategory.name} por usuario ${userId}`);

      return savedCategory.toJSON();
    } catch (error) {
      if (error instanceof ConflictException) {
        throw error;
      }
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      const errorStack = error instanceof Error ? error.stack : undefined;
      this.logger.error(`Error creando categoría: ${errorMessage}`, errorStack);
      throw new BadRequestException('Error al crear la categoría');
    }
  }

  /**
   * Obtiene todas las categorías del usuario
   */
  async findAll(userId: string, includeInactive = false): Promise<Category[]> {
    try {
      const query: any = {
        user: new Types.ObjectId(userId),
      };

      if (!includeInactive) {
        query.isActive = true;
      }

      const categories = await this.categoryModel
        .find(query)
        .sort({ name: 1 })
        .exec();

      return categories.map((category) => category.toJSON());
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      const errorStack = error instanceof Error ? error.stack : undefined;
      this.logger.error(`Error obteniendo categorías: ${errorMessage}`, errorStack);
      throw new BadRequestException('Error al obtener las categorías');
    }
  }

  /**
   * Obtiene una categoría por ID
   */
  async findOne(userId: string, id: string): Promise<Category> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('ID de categoría inválido');
    }

    const category = await this.categoryModel.findById(id).exec();

    if (!category) {
      throw new NotFoundException('Categoría no encontrada');
    }

    // Verificar que la categoría pertenece al usuario
    if (category.user.toString() !== userId) {
      throw new ForbiddenException('No tienes permiso para acceder a esta categoría');
    }

    return category.toJSON();
  }

  /**
   * Actualiza una categoría
   */
  async update(userId: string, id: string, updateCategoryDto: UpdateCategoryDto): Promise<Category> {
    // Verificar propiedad primero
    await this.findOne(userId, id);

    try {
      // Si se está cambiando el nombre, verificar que no exista otro con el mismo nombre
      if (updateCategoryDto.name) {
        const existingCategory = await this.categoryModel.findOne({
          user: new Types.ObjectId(userId),
          name: { $regex: new RegExp(`^${updateCategoryDto.name}$`, 'i') },
          _id: { $ne: new Types.ObjectId(id) },
        });

        if (existingCategory) {
          throw new ConflictException('Ya existe una categoría con este nombre');
        }
      }

      const updatedCategory = await this.categoryModel
        .findByIdAndUpdate(id, updateCategoryDto, { new: true })
        .exec();

      if (!updatedCategory) {
        throw new NotFoundException('Categoría no encontrada');
      }

      this.logger.log(`Categoría actualizada: ${updatedCategory.name}`);
      return updatedCategory.toJSON();
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException || error instanceof ConflictException) {
        throw error;
      }
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      const errorStack = error instanceof Error ? error.stack : undefined;
      this.logger.error(`Error actualizando categoría: ${errorMessage}`, errorStack);
      throw new BadRequestException('Error al actualizar la categoría');
    }
  }

  /**
   * Elimina una categoría (soft delete - desactivar)
   */
  async remove(userId: string, id: string): Promise<void> {
    // Verificar propiedad
    await this.findOne(userId, id);

    // Soft delete: solo desactivar
    await this.categoryModel.findByIdAndUpdate(id, { isActive: false });

    this.logger.log(`Categoría desactivada: ${id}`);
  }

  /**
   * Elimina permanentemente una categoría
   */
  async hardRemove(userId: string, id: string): Promise<void> {
    // Verificar propiedad
    await this.findOne(userId, id);

    const result = await this.categoryModel.findByIdAndDelete(id);

    if (!result) {
      throw new NotFoundException('Categoría no encontrada');
    }

    this.logger.log(`Categoría eliminada permanentemente: ${result.name}`);
  }

  /**
   * Cuenta tareas por categoría
   */
  async countTasksByCategory(userId: string): Promise<{ categoryId: string; categoryName: string; count: number }[]> {
    try {
      // Este método será usado cuando se integre con el servicio de tareas
      const categories = await this.findAll(userId);
      return categories.map((cat) => ({
        categoryId: (cat as any).id,
        categoryName: cat.name,
        count: 0, // Se actualizará con la integración de tareas
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      const errorStack = error instanceof Error ? error.stack : undefined;
      this.logger.error(`Error contando tareas por categoría: ${errorMessage}`, errorStack);
      throw new BadRequestException('Error al contar tareas por categoría');
    }
  }

  /**
   * Crea categorías por defecto para un nuevo usuario
   */
  async createDefaultCategories(userId: string): Promise<Category[]> {
    const defaultCategories = [
      { name: 'Personal', color: '#10b981', icon: 'person', description: 'Tareas personales' },
      { name: 'Trabajo', color: '#3b82f6', icon: 'work', description: 'Tareas laborales' },
      { name: 'Estudio', color: '#8b5cf6', icon: 'school', description: 'Tareas de estudio' },
      { name: 'Hogar', color: '#f59e0b', icon: 'home', description: 'Tareas del hogar' },
    ];

    const createdCategories: Category[] = [];

    for (const cat of defaultCategories) {
      try {
        const category = await this.create(userId, cat);
        createdCategories.push(category);
      } catch (error) {
        // Si ya existe, continuar con la siguiente
        this.logger.warn(`Categoría ${cat.name} ya existe para usuario ${userId}`);
      }
    }

    return createdCategories;
  }
}

