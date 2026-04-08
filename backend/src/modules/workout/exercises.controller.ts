import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('workout')
@Controller('workout/exercises') // Module Prefix + Subpath
export class ExercisesController {
  
  @Get()
  @ApiOperation({ summary: 'Get list of available exercises' })
  getExercises() {
    return [
      { id: '1', label: 'Flexiones' },
      { id: '2', label: 'Sentadillas' },
      // Mock data matching the frontend
    ];
  }
}
