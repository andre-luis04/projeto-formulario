import { TimestampedEntity } from "src/shared/entities/timestamp.entity";
import { Ioption } from "../interfaces/option.interface";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { QuestionEntity } from "src/modules/questions/entities/question.entity";

@Entity()
export class OptionEntity extends TimestampedEntity implements Ioption {
    @PrimaryGeneratedColumn("uuid", {name: "id"})
    id!: string;

    @Column({name: "text"})
    text!: string;

    @Column({name: "is_correct"})
    isCorrect!: boolean;

    @Column({name: 'question_id'})
    questionId!: string;

    @ManyToOne(() => QuestionEntity, (question) => question.option)
    @JoinColumn({name: 'question_id'})
    question!: QuestionEntity;
}
