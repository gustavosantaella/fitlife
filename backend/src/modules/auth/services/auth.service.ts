import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersRepository } from '@src/modules/users/repositories/users.repository';
import { RegisterDto } from '../dto/register.dto';
import { LoginDto } from '../dto/login.dto';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const existingUser = await this.usersRepository.findByEmail(registerDto.email);
    if (existingUser) {
      throw new BadRequestException('El correo electrónico ya está registrado');
    }

    const hashedPassword = await bcrypt.hash(registerDto.password, 10);

    const newUser = await this.usersRepository.create({
      email: registerDto.email,
      password: hashedPassword,
      info: {
        name: registerDto.name,
        phone: registerDto.phone,
        country: registerDto.country,
        birthDate: registerDto.birthDate ? new Date(registerDto.birthDate) : undefined,
      },
    } as any);

    const payload = { email: newUser.email, sub: newUser._id };
    const accessToken = this.jwtService.sign(payload);

    return {
      user: {
        id: newUser._id,
        email: newUser.email,
        info: newUser.info,
        physique: newUser.physique,
      },
      accessToken,
    };
  }

  async login(loginDto: LoginDto) {
    const user = await this.usersRepository.findByEmail(loginDto.email);
    if (!user || !user.password) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const isPasswordValid = await bcrypt.compare(loginDto.password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const payload = { email: user.email, sub: user._id };
    const accessToken = this.jwtService.sign(payload);

    return {
      user: {
        id: user._id,
        email: user.email,
        info: user.info,
        physique: user.physique,
      },
      accessToken,
    };
  }
}
