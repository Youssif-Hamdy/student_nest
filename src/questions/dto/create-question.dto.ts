import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
  Validate,
} from 'class-validator';
import { CorrectIndexMatchesOptionsConstraint } from './correct-index.constraint';

export class CreateQuestionDto {
  @IsString()
  @IsNotEmpty()
  text: string;

  @IsArray()
  @ArrayMinSize(2)
  @ArrayMaxSize(6)
  @IsString({ each: true })
  options: string[];

  @IsInt()
  @Min(0)
  @Validate(CorrectIndexMatchesOptionsConstraint)
  correctIndex: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  points?: number;
}
