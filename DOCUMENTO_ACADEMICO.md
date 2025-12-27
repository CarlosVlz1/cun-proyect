# MODELO DE DATOS PARA SISTEMA DE GESTIÓN DE TAREAS CON MONGODB

## 1. INTRODUCCIÓN

El presente documento describe el modelo de datos implementado en un sistema de gestión de tareas desarrollado con MongoDB, una base de datos NoSQL orientada a documentos. A diferencia de las bases de datos relacionales tradicionales que utilizan tablas con relaciones mediante claves foráneas, MongoDB almacena datos en documentos JSON flexibles dentro de colecciones.

Para mantener relaciones entre entidades en MongoDB, se utiliza el patrón de **referenciación**, que consiste en almacenar el identificador único (`ObjectId`) de un documento en otro documento relacionado. Este enfoque permite mantener la integridad referencial sin las restricciones de un esquema relacional rígido, aprovechando la flexibilidad y escalabilidad que ofrece MongoDB.

El sistema gestiona tres entidades principales: **Usuarios**, **Categorías** y **Tareas**, donde las relaciones se establecen mediante referencias de ObjectId.

---

## 2. MODELO DE ENTIDAD-RELACIÓN CON REFERENCIACIÓN

### 2.1 Diagrama del Modelo de Datos

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        MODELO DE DATOS - MONGODB                         │
│                     (Referenciación por ObjectId)                        │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────┐       ┌─────────────────────┐
│       USER          │       │      CATEGORY       │
├─────────────────────┤       ├─────────────────────┤
│ _id: ObjectId (PK)  │       │ _id: ObjectId (PK)  │
│ username: String    │       │ name: String        │
│ email: String       │       │ description: String │
│ password: String    │       │ color: String       │
│ fullName: String    │       │ icon: String        │
│ isActive: Boolean   │       │ isActive: Boolean   │
│ createdAt: Date     │◄──┐   │ user: ObjectId (FK) │──┐
│ updatedAt: Date     │   │   │ createdAt: Date     │  │
└─────────────────────┘   │   │ updatedAt: Date     │  │
                          │   └─────────────────────┘  │
                          │              ▲             │
                          │              │             │
         ┌────────────────┴──────────────┘             │
         │  Referencias (ObjectId)                     │
         │                                             │
         │   ┌─────────────────────┐                   │
         │   │        TASK         │                   │
         │   ├─────────────────────┤                   │
         │   │ _id: ObjectId (PK)  │                   │
         │   │ title: String       │                   │
         │   │ description: String │                   │
         │   │ status: Enum        │                   │
         │   │ priority: Enum      │                   │
         │   │ dueDate: Date       │                   │
         │   │ tags: [String]      │                   │
         │   │ subtasks: [Object]  │                   │
         │   │ order: Number       │                   │
         │   │ archived: Boolean   │                   │
         │   │ completedAt: Date   │                   │
         └──►│ user: ObjectId (FK) │                   │
             │ category: ObjectId  │◄──────────────────┘
             │ createdAt: Date     │      (FK opcional)
             │ updatedAt: Date     │
             └─────────────────────┘


RELACIONES:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  User (1) ──────► (N) Task      │ Un usuario tiene muchas tareas
  User (1) ──────► (N) Category  │ Un usuario tiene muchas categorías
  Category (1) ──► (N) Task      │ Una categoría agrupa muchas tareas
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

### 2.2 Descripción de Entidades

#### 2.2.1 User (Usuario)

Representa a los usuarios del sistema. Cada usuario posee sus propias tareas y categorías.

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `_id` | ObjectId | Identificador único generado por MongoDB |
| `username` | String | Nombre de usuario (único) |
| `email` | String | Correo electrónico (único) |
| `password` | String | Contraseña hasheada con bcrypt |
| `fullName` | String | Nombre completo del usuario |
| `isActive` | Boolean | Estado de la cuenta |
| `createdAt` | Date | Fecha de creación |
| `updatedAt` | Date | Fecha de última actualización |

#### 2.2.2 Category (Categoría)

Permite organizar las tareas en grupos temáticos. Cada categoría pertenece a un usuario específico.

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `_id` | ObjectId | Identificador único generado por MongoDB |
| `name` | String | Nombre de la categoría (único por usuario) |
| `description` | String | Descripción opcional |
| `color` | String | Color hexadecimal para identificación visual |
| `icon` | String | Nombre del icono asociado |
| `user` | ObjectId | **Referencia** al usuario propietario |
| `isActive` | Boolean | Estado de la categoría |
| `createdAt` | Date | Fecha de creación |
| `updatedAt` | Date | Fecha de última actualización |

#### 2.2.3 Task (Tarea)

Entidad principal que representa las tareas del usuario. Contiene referencias tanto al usuario propietario como a la categoría asignada.

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `_id` | ObjectId | Identificador único generado por MongoDB |
| `title` | String | Título de la tarea |
| `description` | String | Descripción detallada |
| `status` | Enum | Estado: `pendiente`, `en_progreso`, `completada` |
| `priority` | Enum | Prioridad: `baja`, `media`, `alta` |
| `dueDate` | Date | Fecha de vencimiento (opcional) |
| `tags` | [String] | Etiquetas personalizadas |
| `subtasks` | [Object] | Lista de subtareas embebidas |
| `order` | Number | Posición para ordenamiento |
| `user` | ObjectId | **Referencia** al usuario propietario |
| `category` | ObjectId | **Referencia** a la categoría (opcional) |
| `archived` | Boolean | Estado de archivo |
| `completedAt` | Date | Fecha de completación |
| `createdAt` | Date | Fecha de creación |
| `updatedAt` | Date | Fecha de última actualización |

### 2.3 Implementación de la Referenciación

En MongoDB, la referenciación se implementa almacenando el `ObjectId` del documento relacionado. A continuación se muestra un ejemplo de cómo se almacena una tarea con sus referencias:

```json
{
  "_id": "6789abc123def456789abc12",
  "title": "Completar informe mensual",
  "description": "Preparar el reporte de ventas",
  "status": "pendiente",
  "priority": "alta",
  "user": "6789abc123def456789abc00",
  "category": "6789abc123def456789abc05",
  "tags": ["urgente", "reporte"],
  "createdAt": "2025-12-27T10:00:00.000Z",
  "updatedAt": "2025-12-27T10:00:00.000Z"
}
```

Los campos `user` y `category` almacenan únicamente el `ObjectId` de los documentos relacionados. Para obtener la información completa, se utiliza la operación `populate()` de Mongoose que resuelve las referencias:

```typescript
// Consulta con populate para resolver referencias
const task = await this.taskModel
  .findById(taskId)
  .populate('category', 'name color icon')
  .exec();
```

### 2.4 Índices para Optimización

Se definen índices compuestos para optimizar las consultas más frecuentes:

```typescript
// Índices en la colección Task
TaskSchema.index({ user: 1, status: 1 });      // Tareas por usuario y estado
TaskSchema.index({ user: 1, priority: 1 });    // Tareas por usuario y prioridad
TaskSchema.index({ user: 1, category: 1 });    // Tareas por usuario y categoría
TaskSchema.index({ user: 1, dueDate: 1 });     // Tareas por usuario y fecha
TaskSchema.index({ user: 1, archived: 1 });    // Tareas activas/archivadas

// Índice en la colección Category
CategorySchema.index({ user: 1, name: 1 }, { unique: true }); // Nombre único por usuario
```

### 2.5 Ventajas de la Referenciación en MongoDB

| Ventaja | Descripción |
|---------|-------------|
| **Normalización** | Evita duplicación de datos al almacenar solo el ID |
| **Actualización eficiente** | Cambiar una categoría no requiere actualizar todas las tareas |
| **Flexibilidad** | Las referencias son opcionales (una tarea puede no tener categoría) |
| **Escalabilidad** | Los documentos se mantienen pequeños y manejables |
| **Consultas selectivas** | Se puede elegir qué referencias resolver con `populate()` |

---

## 3. CONCLUSIONES

1. **Modelo adaptado a NoSQL**: El modelo de datos implementado aprovecha las características de MongoDB, utilizando referenciación por ObjectId para establecer relaciones entre documentos sin las restricciones de un esquema relacional.

2. **Referenciación efectiva**: La estrategia de almacenar ObjectId en lugar de documentos embebidos permite mantener la integridad de los datos, facilitar actualizaciones y evitar redundancia de información.

3. **Relaciones claras**: Se establecieron tres relaciones principales: Usuario-Tareas (1:N), Usuario-Categorías (1:N) y Categoría-Tareas (1:N), todas implementadas mediante referencias.

4. **Optimización mediante índices**: Los índices compuestos garantizan consultas eficientes en los patrones de acceso más frecuentes del sistema.

5. **Flexibilidad del modelo**: La referencia opcional de categoría en las tareas permite que el usuario organice sus tareas según sus necesidades, sin imponer una estructura rígida.

---

## 4. REFERENCIAS

- MongoDB Inc. (2024). *MongoDB Manual: Data Modeling*. https://www.mongodb.com/docs/manual/data-modeling/

- MongoDB Inc. (2024). *MongoDB Manual: Database References*. https://www.mongodb.com/docs/manual/reference/database-references/

- Mongoose. (2024). *Mongoose Documentation: Populate*. https://mongoosejs.com/docs/populate.html

- Banker, K., Bakkum, P., Verch, S., Garrett, D., & Hawkins, T. (2016). *MongoDB in Action* (2nd ed.). Manning Publications.

- Chodorow, K. (2013). *MongoDB: The Definitive Guide* (2nd ed.). O'Reilly Media.

- NestJS. (2024). *NestJS Documentation: Mongo*. https://docs.nestjs.com/techniques/mongodb

---

*Documento elaborado como parte del sistema de gestión de tareas, describiendo el modelo de datos implementado con MongoDB y el patrón de referenciación.*
