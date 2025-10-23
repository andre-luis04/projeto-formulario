import { TimestampedEntity } from "src/shared/entities/timestamp.entity";
import { Iquestion } from "../interfaces/question.interface";
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { OptionEntity } from "src/modules/options/entities/option.entity";
import { FormEntity } from "src/modules/forms/entities/form.entity";

@Entity()
export class QuestionEntity extends TimestampedEntity implements Iquestion {
  @PrimaryGeneratedColumn("uuid", { name: "id" })
  id!: string;

  @Column({ name: "text" })
  text!: string;

  @Column({ name: "is_bool" })
  IsBool!: boolean;

  @Column({ name: "form_id" })
  formId!: string;

  @OneToMany(() => OptionEntity, (option) => option.question)
  option!: OptionEntity;

  @ManyToOne(() => FormEntity, (form) => form.question)
  @JoinColumn({ name: "form_id" })
  form!: FormEntity;
}
