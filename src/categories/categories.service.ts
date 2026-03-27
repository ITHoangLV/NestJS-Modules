import { Injectable } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Category } from './schemas/category.schema';

@Injectable()
export class CategoriesService {
  constructor(@InjectModel(Category.name) private categoriesModel: Model<Category>) {}
  async create(createCategoryDto: CreateCategoryDto) {
    const createdCategory = await this.categoriesModel.create({
      name: createCategoryDto.name,
      slug: createCategoryDto.slug,
      description: createCategoryDto.description,
    });
    return createdCategory;
  }

  async findAll() {
    return await this.categoriesModel.find();
  }

  async findOne(id: string) {
    return await this.categoriesModel.findOne({ _id: id });
  }

  async update( updateCategoryDto: UpdateCategoryDto) {
    return await this.categoriesModel.updateOne(
      { _id: updateCategoryDto.id },
      { ...updateCategoryDto, updatedAt: new Date() },
    );
  }

  async remove(id: string) {
    return await this.categoriesModel.deleteOne({ _id: id });
  }
}
