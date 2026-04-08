import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { WorkoutService } from '@src/modules/workout/services/workout.service';
import { WorkoutController } from '@src/modules/workout/controllers/workout.controller';
import { ExercisesController } from '@src/modules/workout/controllers/exercises.controller';
import { WorkoutRepository } from '@src/modules/workout/repositories/workout.repository';
import { Workout, WorkoutSchema } from '@src/modules/workout/schema/workout.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Workout.name, schema: WorkoutSchema }]),
  ],
  controllers: [WorkoutController, ExercisesController],
  providers: [WorkoutService, WorkoutRepository],
})
export class WorkoutModule {}
