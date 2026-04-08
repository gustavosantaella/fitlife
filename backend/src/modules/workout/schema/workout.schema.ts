import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { WorkoutEntry, WorkoutEntrySchema } from '@src/modules/workout/schema/workout-entry.schema';

@Schema({ timestamps: true })
export class Workout extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
  userId: string;

  @Prop({ required: true })
  date: Date;

  @Prop({ required: true })
  totalDuration: number; // in minutes or seconds

  @Prop({ required: true })
  totalDurationUnit: string; // 'seconds', 'minutes', 'hours'

  @Prop({ type: [WorkoutEntrySchema], default: [] })
  entries: WorkoutEntry[];
}

export const WorkoutSchema = SchemaFactory.createForClass(Workout);
