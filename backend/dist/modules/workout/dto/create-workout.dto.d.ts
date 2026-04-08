declare class CreateWorkoutEntryDto {
    exerciseId: string;
    usesMachine: boolean;
    machineId?: string;
    series: number;
    repetitions: number;
}
export declare class CreateWorkoutDto {
    userId: string;
    date: string;
    totalDuration: number;
    totalDurationUnit: string;
    entries: CreateWorkoutEntryDto[];
}
export {};
