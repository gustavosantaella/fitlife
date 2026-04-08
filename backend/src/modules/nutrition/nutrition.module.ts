import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Meal, MealSchema } from '@src/modules/nutrition/schema/meal.schema';
import { NutritionRepository } from '@src/modules/nutrition/repositories/nutrition.repository';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Meal.name, schema: MealSchema }]),
  ],
  providers: [NutritionRepository],
  exports: [NutritionRepository],
})
export class NutritionModule {}
