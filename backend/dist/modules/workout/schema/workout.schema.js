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
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkoutSchema = exports.Workout = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const workout_entry_schema_1 = require("./workout-entry.schema");
let Workout = class Workout extends mongoose_2.Document {
    userId;
    date;
    totalDuration;
    totalDurationUnit;
    entries;
};
exports.Workout = Workout;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Schema.Types.ObjectId, ref: 'User', required: true }),
    __metadata("design:type", String)
], Workout.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Date)
], Workout.prototype, "date", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Workout.prototype, "totalDuration", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Workout.prototype, "totalDurationUnit", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [workout_entry_schema_1.WorkoutEntrySchema], default: [] }),
    __metadata("design:type", Array)
], Workout.prototype, "entries", void 0);
exports.Workout = Workout = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Workout);
exports.WorkoutSchema = mongoose_1.SchemaFactory.createForClass(Workout);
//# sourceMappingURL=workout.schema.js.map