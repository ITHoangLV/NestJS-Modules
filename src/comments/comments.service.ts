import { Injectable } from '@nestjs/common';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose/dist/common/mongoose.decorators';
import { Comment } from './schemas/comment.schema';
import { PostService } from 'src/post/post.service';

@Injectable()
export class CommentsService {
  constructor(@InjectModel(Comment.name) private commentModel: Model<Comment>,
    private readonly postService: PostService,
) {}

  async create(createCommentDto: CreateCommentDto) {
    const postExists = await this.postService.findOne(createCommentDto.postId);
    if (!postExists) {
      throw new Error('Không tìm thấy bài viết ');
    }
    return await this.commentModel.create({
      author: createCommentDto.author,
      comment: createCommentDto.comment,
      postId: createCommentDto.postId,
    });
  }

  async findAllByPost(postId: string) {
    return await this.commentModel.find({ postId });
  }

  async findOne(id: string) {
    return await this.commentModel.findById(id);
  }

  async update(id: string, updateCommentDto: UpdateCommentDto) {
    return await this.commentModel.findByIdAndUpdate(id, updateCommentDto, { new: true });
  }

  async remove(id: string) {
    return await this.commentModel.findByIdAndDelete(id);
  }
}
