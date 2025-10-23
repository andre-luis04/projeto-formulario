import { ApiProperty } from "@nestjs/swagger";
import { Ioption } from "../interfaces/option.interface";
import { IsBoolean, IsNotEmpty, IsString } from "class-validator";

export class CreateOptionDto implements Omit<Ioption, "id">{
    @ApiProperty({example: "Boa"})
    @IsString()
    @IsNotEmpty()
    text!: string;
    
    @ApiProperty({example: true})
    @IsBoolean()
    @IsNotEmpty()
    isCorrect!: boolean;
    
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    questionId!: string;
}
