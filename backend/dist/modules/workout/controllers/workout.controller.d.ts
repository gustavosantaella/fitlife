import { WorkoutService } from '@src/modules/workout/services/workout.service';
import { CreateWorkoutDto } from '@src/modules/workout/dto/create-workout.dto';
export declare class WorkoutController {
    private readonly workoutService;
    constructor(workoutService: WorkoutService);
    create(createWorkoutDto: CreateWorkoutDto): Promise<import("@src/utils/controllers/fn").IResponse>;
    findByUserId(userId: string): Promise<import("@src/utils/controllers/fn").IResponse>;
    findOne(id: string): Promise<import("@src/utils/controllers/fn").IResponse>;
    remove(id: string): Promise<import("@src/utils/controllers/fn").IResponse>;
}
