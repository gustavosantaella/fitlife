"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkoutModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const workout_service_1 = require("./services/workout.service");
const workout_controller_1 = require("./controllers/workout.controller");
const exercises_controller_1 = require("./controllers/exercises.controller");
const workout_repository_1 = require("./repositories/workout.repository");
const workout_schema_1 = require("./schema/workout.schema");
let WorkoutModule = class WorkoutModule {
};
exports.WorkoutModule = WorkoutModule;
exports.WorkoutModule = WorkoutModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([{ name: workout_schema_1.Workout.name, schema: workout_schema_1.WorkoutSchema }]),
        ],
        controllers: [workout_controller_1.WorkoutController, exercises_controller_1.ExercisesController],
        providers: [workout_service_1.WorkoutService, workout_repository_1.WorkoutRepository],
    })
], WorkoutModule);
//# sourceMappingURL=workout.module.js.map