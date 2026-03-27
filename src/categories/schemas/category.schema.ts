import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type CategoryDocument = HydratedDocument<Category>;

@Schema({ timestamps: true })
export class Category {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true})
  slug: string; // Link thân thiện (VD: lap-trinh)

  @Prop()
  description: string;
}

export const CategorySchema = SchemaFactory.createForClass(Category);
