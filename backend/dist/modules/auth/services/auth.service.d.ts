import { JwtService } from '@nestjs/jwt';
import { UsersRepository } from '@src/modules/users/repositories/users.repository';
import { RegisterDto } from '../dto/register.dto';
import { LoginDto } from '../dto/login.dto';
export declare class AuthService {
    private readonly usersRepository;
    private readonly jwtService;
    constructor(usersRepository: UsersRepository, jwtService: JwtService);
    register(registerDto: RegisterDto): Promise<{
        user: {
            id: import("mongoose").Types.ObjectId;
            email: string;
            info: import("../../users/schema/user.schema").UserInfo;
            physique: import("../../users/schema/user.schema").UserPhysique;
        };
        accessToken: string;
    }>;
    login(loginDto: LoginDto): Promise<{
        user: {
            id: import("mongoose").Types.ObjectId;
            email: string;
            info: import("../../users/schema/user.schema").UserInfo;
            physique: import("../../users/schema/user.schema").UserPhysique;
        };
        accessToken: string;
    }>;
}
