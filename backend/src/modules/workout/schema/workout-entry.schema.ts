import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class WorkoutEntry extends Document {
  @Prop({ required: true })
  exerciseId: string;

  @Prop({ default: false })
  usesMachine: boolean;

  @Prop()
  machineId: string;

  @Prop({ required: true })
  series: number;

  @Prop({ required: true })
  repetitions: number;
}

export const WorkoutEntrySchema = SchemaFactory.createForClass(WorkoutEntry);
