import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsString,
  IsOptional,
  MaxLength,
  Matches,
} from 'class-validator';

export class CreateCategoryDto {
  @ApiProperty({
    description: 'Nombre de la categoría',
    example: 'Trabajo',
    maxLength: 100,
  })
  @IsNotEmpty({ message: 'El nombre es requerido' })
  @IsString({ message: 'El nombre debe ser texto' })
  @MaxLength(100, { message: 'El nombre no puede exceder 100 caracteres' })
  name!: string;

  @ApiProperty({
    description: 'Descripción de la categoría',
    example: 'Tareas relacionadas con el trabajo',
    required: false,
    maxLength: 500,
  })
  @IsOptional()
  @IsString({ message: 'La descripción debe ser texto' })
  @MaxLength(500, { message: 'La descripción no puede exceder 500 caracteres' })
  description?: string;

  @ApiProperty({
    description: 'Color de la categoría (código hexadecimal)',
    example: '#3b82f6',
    required: false,
  })
  @IsOptional()
  @IsString({ message: 'El color debe ser texto' })
  @Matches(/^#[0-9A-Fa-f]{6}$/, {
    message: 'El color debe ser un código hexadecimal válido (ej: #3b82f6)',
  })
  color?: string;

  @ApiProperty({
    description: 'Icono de la categoría',
    example: 'work',
    required: false,
  })
  @IsOptional()
  @IsString({ message: 'El icono debe ser texto' })
  @MaxLength(50, { message: 'El icono no puede exceder 50 caracteres' })
  icon?: string;
}

