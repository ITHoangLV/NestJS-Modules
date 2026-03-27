import { Global, Module } from '@nestjs/common';
import { SlugService } from './slug.service';

@Global() // Cái decorator cực kỳ quan trọng! Nó biến module này thành "Toàn cầu"
@Module({
  providers: [SlugService],
  exports: [SlugService], // Bắt buộc phải export thì các module khác mới mượn được
})
export class SharedModule {}