import { Injectable } from '@nestjs/common';
import { WorkoutRepository } from '@src/modules/workout/repositories/workout.repository';
import { CreateWorkoutDto } from '@src/modules/workout/dto/create-workout.dto';

@Injectable()
export class WorkoutService {
  constructor(private readonly workoutRepository: WorkoutRepository) {}

  async create(createWorkoutDto: CreateWorkoutDto) {
    return this.workoutRepository.create(createWorkoutDto);
  }

  async findByUserId(userId: string) {
    return this.workoutRepository.findByUserId(userId);
  }

  async findOne(id: string) {
    return this.workoutRepository.findOne(id);
  }

  async remove(id: string) {
    return this.workoutRepository.remove(id);
  }
}
