"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NutritionRepository = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const meal_schema_1 = require("../schema/meal.schema");
let NutritionRepository = class NutritionRepository {
    mealModel;
    constructor(mealModel) {
        this.mealModel = mealModel;
    }
    async create(createMealDto) {
        const createdMeal = new this.mealModel(createMealDto);
        return createdMeal.save();
    }
    async findByUserId(userId) {
        return this.mealModel.find({ userId }).exec();
    }
    async remove(id) {
        return this.mealModel.findByIdAndDelete(id).exec();
    }
};
exports.NutritionRepository = NutritionRepository;
exports.NutritionRepository = NutritionRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(meal_schema_1.Meal.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], NutritionRepository);
//# sourceMappingURL=nutrition.repository.js.map