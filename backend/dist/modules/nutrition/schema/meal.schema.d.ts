import { Document, Schema as MongooseSchema } from 'mongoose';
export declare class Meal extends Document {
    userId: string;
    date: Date;
    type: string;
    kcal: number;
    description: string;
}
export declare const MealSchema: MongooseSchema<Meal, import("mongoose").Model<Meal, any, any, any, any, any, Meal>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Meal, Document<unknown, {}, Meal, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Meal & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    _id?: import("mongoose").SchemaDefinitionProperty<import("mongoose").Types.ObjectId, Meal, Document<unknown, {}, Meal, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Meal & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    type?: import("mongoose").SchemaDefinitionProperty<string, Meal, Document<unknown, {}, Meal, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Meal & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    date?: import("mongoose").SchemaDefinitionProperty<Date, Meal, Document<unknown, {}, Meal, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Meal & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<string, Meal, Document<unknown, {}, Meal, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Meal & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    userId?: import("mongoose").SchemaDefinitionProperty<string, Meal, Document<unknown, {}, Meal, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Meal & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    kcal?: import("mongoose").SchemaDefinitionProperty<number, Meal, Document<unknown, {}, Meal, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Meal & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Meal>;
