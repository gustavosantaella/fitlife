import { Controller, Post, Body, HttpStatus } from '@nestjs/common';
import { AuthService } from '@src/modules/auth/services/auth.service';
import { RegisterDto } from '@src/modules/auth/dto/register.dto';
import { LoginDto } from '@src/modules/auth/dto/login.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { response } from '@src/utils/controllers/fn';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @ApiOperation({ summary: 'Register a new user' })
  async register(@Body() registerDto: RegisterDto) {
    const data = await this.authService.register(registerDto);
    return response(true, 'Registro exitoso', data, null, HttpStatus.CREATED);
  }

  @Post('login')
  @ApiOperation({ summary: 'Login user' })
  async login(@Body() loginDto: LoginDto) {
    const data = await this.authService.login(loginDto);
    return response(true, 'Inicio de sesión exitoso', data, null, HttpStatus.OK);
  }
}
