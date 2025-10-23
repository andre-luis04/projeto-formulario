import { QuestionType } from "src/enums/type.enum";
import { Iquestion } from "../interfaces/question.interface";
import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsNotEmpty, IsString } from "class-validator";

export class CreateQuestionDto implements Omit<Iquestion, 'id'>{
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    text!: string;

    @ApiProperty()
    @IsBoolean()
    @IsNotEmpty()
    IsBool!: boolean;
    
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    formId!: string;
}
