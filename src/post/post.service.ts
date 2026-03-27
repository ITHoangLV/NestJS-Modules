import { Injectable } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { Post } from './entities/post.entity';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose/dist/common/mongoose.decorators';

@Injectable()
export class PostService {
  constructor(@InjectModel(Post.name) private PostModel: Model<Post>) {}
  async create(createPostDto: CreatePostDto) {
    const createdPost = await this.PostModel.create({
      ...createPostDto,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return createdPost;
  }

  async findAll() {
    return await this.PostModel.find();
  }
  async findAllByCategories(categoryId: string) {
    return await this.PostModel.find({categoryId: categoryId});
  }

  async findOne(id: string) {
    return await this.PostModel.findOne({ _id: id });
  }

  async update(updatePostDto: UpdatePostDto) {
    return await this.PostModel.updateOne(
      { _id: updatePostDto._id },
      { ...updatePostDto, updatedAt: new Date() });
  }

  async remove(id: string) {
    return await this.PostModel.deleteOne({ _id: id });
}
}