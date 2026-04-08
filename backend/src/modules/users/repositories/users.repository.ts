import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from '@src/modules/users/schema/user.schema';
import { CreateUserDto } from '@src/modules/users/dto/create-user.dto';

@Injectable()
export class UsersRepository {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    const createdUser = new this.userModel(createUserDto);
    return createdUser.save() as unknown as User;
  }

  async findAll(): Promise<User[]> {
    return this.userModel.find().exec() as unknown as User[];
  }

  async findOne(id: string): Promise<User> {
    return this.userModel.findById(id).exec() as unknown as User;
  }

  async findByEmail(email: string): Promise<User> {
    return this.userModel.findOne({ email }).exec() as unknown as User;
  }

  async update(id: string, updateUserDto: any): Promise<User> {
    return this.userModel.findByIdAndUpdate(id, updateUserDto, { new: true }).exec() as unknown as User;
  }

  async remove(id: string): Promise<any> {
    return this.userModel.findByIdAndDelete(id).exec();
  }
}
