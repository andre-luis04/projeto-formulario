import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Iform } from "../interfaces/form.interface";
import { TimestampedEntity } from "src/shared/entities/timestamp.entity";
import { QuestionEntity } from "src/modules/questions/entities/question.entity";

@Entity({ name: "forms" })
export class FormEntity extends TimestampedEntity implements Iform {
  @PrimaryGeneratedColumn("uuid", { name: "id" })
  id!: string;

  @Column({ name: "title" })
  title!: string;

  @OneToMany(() => QuestionEntity, (question) => question.form)
  question?: QuestionEntity;
}
