import { Module } from '@nestjs/common';
import { FormsService } from './forms.service';
import { FormsController } from './forms.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FormEntity } from './entities/form.entity';

@Module({
  controllers: [FormsController],
  providers: [FormsService],
  imports: [TypeOrmModule.forFeature([FormEntity])]
})
export class FormsModule {}
