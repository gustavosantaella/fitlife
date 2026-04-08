import { Model } from 'mongoose';
import { Meal } from '@src/modules/nutrition/schema/meal.schema';
export declare class NutritionRepository {
    private mealModel;
    constructor(mealModel: Model<Meal>);
    create(createMealDto: any): Promise<Meal>;
    findByUserId(userId: string): Promise<Meal[]>;
    remove(id: string): Promise<any>;
}
