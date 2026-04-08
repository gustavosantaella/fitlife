import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class Meal extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
  userId: string;

  @Prop({ required: true })
  date: Date;

  @Prop({ required: true })
  type: string; // 'Breakfast', 'Lunch', 'Dinner', 'Snack'

  @Prop({ required: true })
  kcal: number;

  @Prop()
  description: string;
}

export const MealSchema = SchemaFactory.createForClass(Meal);
