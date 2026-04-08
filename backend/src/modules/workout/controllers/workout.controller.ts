import { Controller, Get, Post, Body, Param, Delete, HttpStatus } from '@nestjs/common';
import { WorkoutService } from '@src/modules/workout/services/workout.service';
import { CreateWorkoutDto } from '@src/modules/workout/dto/create-workout.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { response } from '@src/utils/controllers/fn';

@ApiTags('workout')
@Controller('workout')
export class WorkoutController {
  constructor(private readonly workoutService: WorkoutService) {}

  @Post()
  @ApiOperation({ summary: 'Log a new workout' })
  async create(@Body() createWorkoutDto: CreateWorkoutDto) {
    const data = await this.workoutService.create(createWorkoutDto);
    return response(true, 'Entrenamiento registrado correctamente', data, null, HttpStatus.CREATED);
  }

  @Get('user/:userId')
  @ApiOperation({ summary: 'Get workouts by user ID' })
  async findByUserId(@Param('userId') userId: string) {
    const data = await this.workoutService.findByUserId(userId);
    return response(true, 'Entrenamientos recuperados', data);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a workout by ID' })
  async findOne(@Param('id') id: string) {
    const data = await this.workoutService.findOne(id);
    return response(true, 'Entrenamiento recuperado', data);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a workout' })
  async remove(@Param('id') id: string) {
    const data = await this.workoutService.remove(id);
    return response(true, 'Entrenamiento eliminado', data);
  }
}
