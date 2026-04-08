import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersService } from '@src/modules/users/services/users.service';
import { UsersController } from '@src/modules/users/controllers/users.controller';
import { ProfileController } from '@src/modules/users/controllers/profile.controller';
import { UsersRepository } from '@src/modules/users/repositories/users.repository';
import { User, UserSchema } from '@src/modules/users/schema/user.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
  ],
  controllers: [UsersController, ProfileController],
  providers: [UsersService, UsersRepository],
  exports: [UsersService, UsersRepository],
})
export class UsersModule { };
