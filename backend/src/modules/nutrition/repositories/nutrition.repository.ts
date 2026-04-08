import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Meal } from '@src/modules/nutrition/schema/meal.schema';

@Injectable()
export class NutritionRepository {
  constructor(@InjectModel(Meal.name) private mealModel: Model<Meal>) { }

  async create(createMealDto: any): Promise<Meal> {
    const createdMeal = new this.mealModel(createMealDto);
    return createdMeal.save();
  }

  async findByUserId(userId: string): Promise<Meal[]> {
    return this.mealModel.find({ userId }).exec();
  }

  async remove(id: string): Promise<any> {
    return this.mealModel.findByIdAndDelete(id).exec() as unknown as any;
  }
}
