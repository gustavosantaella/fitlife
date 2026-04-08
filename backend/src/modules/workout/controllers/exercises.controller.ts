import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { response } from '@src/utils/controllers/fn';

@ApiTags('workout')
@Controller('workout/exercises')
export class ExercisesController {
  
  @Get()
  @ApiOperation({ summary: 'Get list of available exercises' })
  getExercises() {
    const data = [
      { id: '1', label: 'Flexiones' },
      { id: '2', label: 'Sentadillas' },
    ];
    return response(true, 'Ejercicios recuperados', data);
  }
}
