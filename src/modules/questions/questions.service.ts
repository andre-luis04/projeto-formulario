import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateQuestionDto } from './dto/create-question.dto';
import { UpdateQuestionDto } from './dto/update-question.dto';
import { QuestionEntity } from './entities/question.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { NotFoundError } from 'rxjs';

@Injectable()
export class QuestionsService {
  constructor(
    @InjectRepository(QuestionEntity)
    private readonly questionRepository: Repository<QuestionEntity>
  ){}

  async create(createQuestionDto: CreateQuestionDto): Promise<QuestionEntity> {
    const question = this.questionRepository.create(createQuestionDto);
    return this.questionRepository.save(question);
  }

  async findOne(id: string): Promise<QuestionEntity> {
    const question =  await this.questionRepository.findOne({where: {id}, relations: {option: true}})
    if(!question){
      throw new NotFoundException('pergunta não encontrada')
    }
    return question;
  }

  async questionsByFormId(formId: string): Promise<QuestionEntity[]>{
    return this.questionRepository.find({where: {formId: formId}, relations: {option: true}})
  }

  async update(id: string, updateQuestionDto: UpdateQuestionDto): Promise<void> {
    const question = await this.findOne(id);
    await this.questionRepository.update(question.id, updateQuestionDto);
  }

  async remove(id: string): Promise<void> {
    const question = await this.findOne(id);
    await this.questionRepository.remove(question);

  }
}
