import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Workout } from '@src/modules/workout/schema/workout.schema';
import { CreateWorkoutDto } from '@src/modules/workout/dto/create-workout.dto';

@Injectable()
export class WorkoutRepository {
  constructor(@InjectModel(Workout.name) private workoutModel: Model<Workout>) {}

  async create(createWorkoutDto: CreateWorkoutDto): Promise<Workout> {
    const createdWorkout = new this.workoutModel(createWorkoutDto);
    return createdWorkout.save() as unknown as Workout;
  }

  async findByUserId(userId: string): Promise<Workout[]> {
    return this.workoutModel.find({ userId }).populate('userId').exec() as unknown as Workout[];
  }

  async findOne(id: string): Promise<Workout> {
    return this.workoutModel.findById(id).populate('userId').exec() as unknown as Workout;
  }

  async remove(id: string): Promise<any> {
    return this.workoutModel.findByIdAndDelete(id).exec();
  }
}
