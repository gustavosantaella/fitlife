import { Document } from 'mongoose';
export declare class WorkoutEntry extends Document {
    exerciseId: string;
    usesMachine: boolean;
    machineId: string;
    series: number;
    repetitions: number;
}
export declare const WorkoutEntrySchema: import("mongoose").Schema<WorkoutEntry, import("mongoose").Model<WorkoutEntry, any, any, any, any, any, WorkoutEntry>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, WorkoutEntry, Document<unknown, {}, WorkoutEntry, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<WorkoutEntry & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    _id?: import("mongoose").SchemaDefinitionProperty<import("mongoose").Types.ObjectId, WorkoutEntry, Document<unknown, {}, WorkoutEntry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkoutEntry & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    exerciseId?: import("mongoose").SchemaDefinitionProperty<string, WorkoutEntry, Document<unknown, {}, WorkoutEntry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkoutEntry & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    usesMachine?: import("mongoose").SchemaDefinitionProperty<boolean, WorkoutEntry, Document<unknown, {}, WorkoutEntry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkoutEntry & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    machineId?: import("mongoose").SchemaDefinitionProperty<string, WorkoutEntry, Document<unknown, {}, WorkoutEntry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkoutEntry & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    series?: import("mongoose").SchemaDefinitionProperty<number, WorkoutEntry, Document<unknown, {}, WorkoutEntry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkoutEntry & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    repetitions?: import("mongoose").SchemaDefinitionProperty<number, WorkoutEntry, Document<unknown, {}, WorkoutEntry, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<WorkoutEntry & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, WorkoutEntry>;
