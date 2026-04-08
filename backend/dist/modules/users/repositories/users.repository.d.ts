import { Model } from 'mongoose';
import { User } from '@src/modules/users/schema/user.schema';
import { CreateUserDto } from '@src/modules/users/dto/create-user.dto';
export declare class UsersRepository {
    private userModel;
    constructor(userModel: Model<User>);
    create(createUserDto: CreateUserDto): Promise<User>;
    findAll(): Promise<User[]>;
    findOne(id: string): Promise<User>;
    findByEmail(email: string): Promise<User>;
    update(id: string, updateUserDto: any): Promise<User>;
    remove(id: string): Promise<any>;
}
