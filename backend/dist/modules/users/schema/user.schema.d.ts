import { Document } from 'mongoose';
export declare class UserInfo {
    name?: string;
    phone?: string;
    country?: string;
    birthDate?: Date;
    height?: number;
    weight?: number;
    age?: number;
    profileImage?: string;
}
export declare const UserInfoSchema: import("mongoose").Schema<UserInfo, import("mongoose").Model<UserInfo, any, any, any, any, any, UserInfo>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, UserInfo, Document<unknown, {}, UserInfo, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<UserInfo & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    name?: import("mongoose").SchemaDefinitionProperty<string | undefined, UserInfo, Document<unknown, {}, UserInfo, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<UserInfo & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    phone?: import("mongoose").SchemaDefinitionProperty<string | undefined, UserInfo, Document<unknown, {}, UserInfo, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<UserInfo & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    country?: import("mongoose").SchemaDefinitionProperty<string | undefined, UserInfo, Document<unknown, {}, UserInfo, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<UserInfo & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    birthDate?: import("mongoose").SchemaDefinitionProperty<Date | undefined, UserInfo, Document<unknown, {}, UserInfo, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<UserInfo & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    height?: import("mongoose").SchemaDefinitionProperty<number | undefined, UserInfo, Document<unknown, {}, UserInfo, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<UserInfo & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    weight?: import("mongoose").SchemaDefinitionProperty<number | undefined, UserInfo, Document<unknown, {}, UserInfo, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<UserInfo & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    age?: import("mongoose").SchemaDefinitionProperty<number | undefined, UserInfo, Document<unknown, {}, UserInfo, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<UserInfo & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    profileImage?: import("mongoose").SchemaDefinitionProperty<string | undefined, UserInfo, Document<unknown, {}, UserInfo, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<UserInfo & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, UserInfo>;
export declare class User extends Document {
    email: string;
    password?: string;
    info: UserInfo;
}
export declare const UserSchema: import("mongoose").Schema<User, import("mongoose").Model<User, any, any, any, any, any, User>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, User, Document<unknown, {}, User, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<User & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    _id?: import("mongoose").SchemaDefinitionProperty<import("mongoose").Types.ObjectId, User, Document<unknown, {}, User, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<User & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    email?: import("mongoose").SchemaDefinitionProperty<string, User, Document<unknown, {}, User, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<User & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    password?: import("mongoose").SchemaDefinitionProperty<string | undefined, User, Document<unknown, {}, User, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<User & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    info?: import("mongoose").SchemaDefinitionProperty<UserInfo, User, Document<unknown, {}, User, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<User & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, User>;
