import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ _id: false })
export class UserPhysique {
  @Prop()
  height?: number; // cm

  @Prop()
  weight?: number; // kg

  @Prop()
  age?: number;
}
export const UserPhysiqueSchema = SchemaFactory.createForClass(UserPhysique);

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

  @Prop({ type: UserPhysiqueSchema, default: {} })
  physique: UserPhysique;
}

export const UserSchema = SchemaFactory.createForClass(User);
