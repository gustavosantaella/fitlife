import { Model } from 'mongoose';
import { Workout } from '@src/modules/workout/schema/workout.schema';
import { CreateWorkoutDto } from '@src/modules/workout/dto/create-workout.dto';
export declare class WorkoutRepository {
    private workoutModel;
    constructor(workoutModel: Model<Workout>);
    create(createWorkoutDto: CreateWorkoutDto): Promise<Workout>;
    findByUserId(userId: string): Promise<Workout[]>;
    findOne(id: string): Promise<Workout>;
    remove(id: string): Promise<any>;
}
