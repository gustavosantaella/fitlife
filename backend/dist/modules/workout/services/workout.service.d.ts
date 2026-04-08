import { WorkoutRepository } from '@src/modules/workout/repositories/workout.repository';
import { CreateWorkoutDto } from '@src/modules/workout/dto/create-workout.dto';
export declare class WorkoutService {
    private readonly workoutRepository;
    constructor(workoutRepository: WorkoutRepository);
    create(createWorkoutDto: CreateWorkoutDto): Promise<import("../schema/workout.schema").Workout>;
    findByUserId(userId: string): Promise<import("../schema/workout.schema").Workout[]>;
    findOne(id: string): Promise<import("../schema/workout.schema").Workout>;
    remove(id: string): Promise<any>;
}
