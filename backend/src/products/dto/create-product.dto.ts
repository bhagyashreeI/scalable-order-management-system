
import {
  IsString,
  IsNotEmpty,
  MaxLength,
  Matches,
  IsInt,
  Min,
} from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  name: string;

  @IsString()
  @Matches(/^\d{1,8}(\.\d{1,2})?$/)
  price: string;

  @IsInt()
  @Min(0)
  stock: number;
}
