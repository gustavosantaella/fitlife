import { IsString, IsNumber, IsArray, IsBoolean, IsOptional, ValidateNested, IsDateString } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

class CreateWorkoutEntryDto {
  @ApiProperty()
  @IsString()
  exerciseId: string;

  @ApiProperty({ default: false })
  @IsBoolean()
  usesMachine: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  machineId?: string;

  @ApiProperty()
  @IsNumber()
  series: number;

  @ApiProperty()
  @IsNumber()
  repetitions: number;
}

export class CreateWorkoutDto {
  @ApiProperty()
  @IsString()
  userId: string;

  @ApiProperty()
  @IsDateString()
  date: string;

  @ApiProperty()
  @IsNumber()
  totalDuration: number;

  @ApiProperty()
  @IsString()
  totalDurationUnit: string;

  @ApiProperty({ type: [CreateWorkoutEntryDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateWorkoutEntryDto)
  entries: CreateWorkoutEntryDto[];
}
