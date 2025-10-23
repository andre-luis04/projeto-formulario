import { ApiProperty } from "@nestjs/swagger";
import { Iform } from "../interfaces/form.interface";
import { IsNotEmpty, IsString } from "class-validator";

export class CreateFormDto implements Omit<Iform, "id"> {
  @ApiProperty({ example: "Formulário de satisfação" })
  @IsString()
  @IsNotEmpty()
  title!: string;
}
