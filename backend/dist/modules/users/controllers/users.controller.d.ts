import { UsersService } from '@src/modules/users/services/users.service';
import { CreateUserDto } from '@src/modules/users/dto/create-user.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    create(createUserDto: CreateUserDto): Promise<import("@src/utils/controllers/fn").IResponse>;
    findAll(): Promise<import("@src/utils/controllers/fn").IResponse>;
    findOne(id: string): Promise<import("@src/utils/controllers/fn").IResponse>;
    update(id: string, updateUserDto: any): Promise<import("@src/utils/controllers/fn").IResponse>;
    remove(id: string): Promise<import("@src/utils/controllers/fn").IResponse>;
}
