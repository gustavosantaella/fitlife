import { UsersRepository } from '@src/modules/users/repositories/users.repository';
import { CreateUserDto } from '@src/modules/users/dto/create-user.dto';
export declare class UsersService {
    private readonly usersRepository;
    constructor(usersRepository: UsersRepository);
    create(createUserDto: CreateUserDto): Promise<import("../schema/user.schema").User>;
    findAll(): Promise<import("../schema/user.schema").User[]>;
    findOne(id: string): Promise<import("../schema/user.schema").User>;
    update(id: string, updateUserDto: any): Promise<import("../schema/user.schema").User>;
    remove(id: string): Promise<any>;
}
