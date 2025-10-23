import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateFormDto } from "./dto/create-form.dto";
import { UpdateFormDto } from "./dto/update-form.dto";
import { Repository } from "typeorm";
import { FormEntity } from "./entities/form.entity";
import { InjectRepository } from "@nestjs/typeorm";

@Injectable()
export class FormsService {
  constructor(
    @InjectRepository(FormEntity)
    private readonly formRepository: Repository<FormEntity>
  ) {}
  async create(createFormDto: CreateFormDto): Promise<FormEntity> {
    const form = this.formRepository.create(createFormDto);
    return await this.formRepository.save(form);
  }

  async findAll(): Promise<FormEntity[]> {
    return this.formRepository.find();
  }

  async findOne(id: string): Promise<FormEntity> {
    const form = await this.formRepository.findOne({
      where: { id },
      relations: { question: true },
    });
    if (!form) {
      throw new NotFoundException("formulario não encontrado");
    }
    return form;
  }

  async update(id: string, updateFormDto: UpdateFormDto): Promise<void> {
    const form = await this.findOne(id);
    await this.formRepository.update(form.id, updateFormDto);
  }

  async remove(id: string): Promise<void> {
    const form = await this.findOne(id);
    await this.formRepository.remove(form);
  }
}
