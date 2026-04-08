import { Controller, Get, Body, Patch, Param, HttpStatus } from '@nestjs/common';
import { UsersService } from '@src/modules/users/services/users.service';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { response } from '@src/utils/controllers/fn';

@ApiTags('users')
@Controller('users/profile')
export class ProfileController {
  constructor(private readonly usersService: UsersService) {}

  @Get(':id')
  @ApiOperation({ summary: 'Get profile details' })
  async getProfile(@Param('id') id: string) {
    const data = await this.usersService.findOne(id);
    return response(true, 'Perfil recuperado', data);
  }

  @Patch(':id/stats')
  @ApiOperation({ summary: 'Update physical stats (height, weight)' })
  async updateStats(@Param('id') id: string, @Body() body: any) {
    const data = await this.usersService.update(id, body);
    return response(true, 'Estadísticas del perfil actualizadas correctamente', data);
  }
}
