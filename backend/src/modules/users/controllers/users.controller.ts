import { Controller, Get, Post, Body, Patch, Param, Delete, HttpStatus } from '@nestjs/common';
import { UsersService } from '@src/modules/users/services/users.service';
import { CreateUserDto } from '@src/modules/users/dto/create-user.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { response } from '@src/utils/controllers/fn';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new user' })
  async create(@Body() createUserDto: CreateUserDto) {
    const data = await this.usersService.create(createUserDto);
    return response(true, 'Usuario creado exitosamente', data, null, HttpStatus.CREATED);
  }

  @Get()
  @ApiOperation({ summary: 'Get all users' })
  async findAll() {
    const data = await this.usersService.findAll();
    return response(true, 'Usuarios recuperados correctamente', data);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a user by ID' })
  async findOne(@Param('id') id: string) {
    const data = await this.usersService.findOne(id);
    return response(true, 'Usuario recuperado correctamente', data);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a user' })
  async update(@Param('id') id: string, @Body() updateUserDto: any) {
    const user = await this.usersService.update(id, updateUserDto);
    const { password, ...data } = user.toObject();
    return response(true, 'Usuario actualizado correctamente', data);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a user' })
  async remove(@Param('id') id: string) {
    const data = await this.usersService.remove(id);
    return response(true, 'Usuario eliminado correctamente', data);
  }
}
