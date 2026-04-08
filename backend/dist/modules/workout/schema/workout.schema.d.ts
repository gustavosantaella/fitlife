import { Document, Schema as MongooseSchema } from 'mongoose';
import { WorkoutEntry } from '@src/modules/workout/schema/workout-entry.schema';
export declare class Workout extends Document {
    userId: string;
    date: Date;
    totalDuration: number;
    totalDurationUnit: string;
    entries: WorkoutEntry[];
}
export declare const WorkoutSchema: MongooseSchema<Workout, import("mongoose").Model<Workout, any, any, any, any, any, Workout>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Workout, Document<unknown, {}, Workout, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Workout & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    _id?: import("mongoose").SchemaDefinitionProperty<import("mongoose").Types.ObjectId, Workout, Document<unknown, {}, Workout, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Workout & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    date?: import("mongoose").SchemaDefinitionProperty<Date, Workout, Document<unknown, {}, Workout, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Workout & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    entries?: import("mongoose").SchemaDefinitionProperty<WorkoutEntry[], Workout, Document<unknown, {}, Workout, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Workout & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    userId?: import("mongoose").SchemaDefinitionProperty<string, Workout, Document<unknown, {}, Workout, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Workout & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    totalDuration?: import("mongoose").SchemaDefinitionProperty<number, Workout, Document<unknown, {}, Workout, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Workout & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    totalDurationUnit?: import("mongoose").SchemaDefinitionProperty<string, Workout, Document<unknown, {}, Workout, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Workout & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Workout>;
