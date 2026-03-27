import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { Category } from 'src/categories/entities/category.entity';

export type PostDocument = HydratedDocument<Post>;
@Schema()
export class Post {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  content: string;

  @Prop({ required: true })
  author: string;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true }) 
  categoryId: Category;

  @Prop()
  createdAt: Date;

  @Prop()
  updatedAt: Date;
}
export const PostSchema = SchemaFactory.createForClass(Post);
