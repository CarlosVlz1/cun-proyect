import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { ApiProperty } from '@nestjs/swagger';

export type CategoryDocument = Category & Document;

@Schema({ timestamps: true })
export class Category {
  @ApiProperty({
    description: 'Nombre de la categoría',
    example: 'Trabajo',
  })
  @Prop({ required: true, trim: true, minlength: 1, maxlength: 100 })
  name!: string;

  @ApiProperty({
    description: 'Descripción de la categoría',
    example: 'Tareas relacionadas con el trabajo',
    required: false,
  })
  @Prop({ default: '', maxlength: 500 })
  description!: string;

  @ApiProperty({
    description: 'Color de la categoría (código hexadecimal)',
    example: '#3b82f6',
  })
  @Prop({ default: '#6b7280', match: /^#[0-9A-Fa-f]{6}$/ })
  color!: string;

  @ApiProperty({
    description: 'Icono de la categoría (nombre del icono)',
    example: 'work',
    required: false,
  })
  @Prop({ default: 'folder' })
  icon!: string;

  @ApiProperty({
    description: 'ID del usuario propietario',
    example: '507f1f77bcf86cd799439011',
  })
  @Prop({ type: Types.ObjectId, ref: 'User', required: true, index: true })
  user!: Types.ObjectId;

  @ApiProperty({
    description: 'Indica si la categoría está activa',
    example: true,
  })
  @Prop({ default: true })
  isActive!: boolean;

  @ApiProperty({ description: 'Fecha de creación' })
  createdAt!: Date;

  @ApiProperty({ description: 'Fecha de última actualización' })
  updatedAt!: Date;
}

export const CategorySchema = SchemaFactory.createForClass(Category);

// Índice compuesto para nombre único por usuario
CategorySchema.index({ user: 1, name: 1 }, { unique: true });

// Virtual para ID
CategorySchema.virtual('id').get(function () {
  return this._id.toHexString();
});

// Configuración de toJSON
CategorySchema.set('toJSON', {
  virtuals: true,
  transform: function (doc, ret: Record<string, any>) {
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

