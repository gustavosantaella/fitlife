import { AuthService } from '@src/modules/auth/services/auth.service';
import { RegisterDto } from '@src/modules/auth/dto/register.dto';
import { LoginDto } from '@src/modules/auth/dto/login.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(registerDto: RegisterDto): Promise<import("@src/utils/controllers/fn").IResponse>;
    login(loginDto: LoginDto): Promise<import("@src/utils/controllers/fn").IResponse>;
}
