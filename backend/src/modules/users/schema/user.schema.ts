import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ _id: false })
export class UserInfo {
  @Prop()
  name?: string;

  @Prop()
  phone?: string;

  @Prop()
  country?: string;

  @Prop()
  birthDate?: Date;

  @Prop()
  height?: number;

  @Prop()
  weight?: number;

  @Prop()
  age?: number;

  @Prop()
  profileImage?: string;
}
export const UserInfoSchema = SchemaFactory.createForClass(UserInfo);

@Schema({ timestamps: true })
export class User extends Document {
  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true })
  password?: string;

  @Prop({ type: UserInfoSchema, default: {} })
  info: UserInfo;
}

export const UserSchema = SchemaFactory.createForClass(User);
