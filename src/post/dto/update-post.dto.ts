import { PartialType } from '@nestjs/mapped-types';
import { CreatePostDto } from './create-post.dto';

export class UpdatePostDto extends PartialType(CreatePostDto) {
  _id: string;
}
// PartialType : Biến tất cả thành không bắt buộc
// OmitType : Loại bỏ một số thuộc tính nào đó, còn lại vẫn bắt buộc
// PickType : Chỉ chọn một số thuộc tính nào đó, còn lại sẽ bị loại bỏ

