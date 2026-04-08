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
exports.UserSchema = exports.User = exports.UserInfoSchema = exports.UserInfo = exports.UserPhysiqueSchema = exports.UserPhysique = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let UserPhysique = class UserPhysique {
    height;
    weight;
    age;
};
exports.UserPhysique = UserPhysique;
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], UserPhysique.prototype, "height", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], UserPhysique.prototype, "weight", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], UserPhysique.prototype, "age", void 0);
exports.UserPhysique = UserPhysique = __decorate([
    (0, mongoose_1.Schema)({ _id: false })
], UserPhysique);
exports.UserPhysiqueSchema = mongoose_1.SchemaFactory.createForClass(UserPhysique);
let UserInfo = class UserInfo {
    name;
    phone;
    country;
    birthDate;
    profileImage;
};
exports.UserInfo = UserInfo;
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], UserInfo.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], UserInfo.prototype, "phone", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], UserInfo.prototype, "country", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], UserInfo.prototype, "birthDate", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], UserInfo.prototype, "profileImage", void 0);
exports.UserInfo = UserInfo = __decorate([
    (0, mongoose_1.Schema)({ _id: false })
], UserInfo);
exports.UserInfoSchema = mongoose_1.SchemaFactory.createForClass(UserInfo);
let User = class User extends mongoose_2.Document {
    email;
    password;
    info;
    physique;
};
exports.User = User;
__decorate([
    (0, mongoose_1.Prop)({ required: true, unique: true }),
    __metadata("design:type", String)
], User.prototype, "email", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], User.prototype, "password", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: exports.UserInfoSchema, default: {} }),
    __metadata("design:type", UserInfo)
], User.prototype, "info", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: exports.UserPhysiqueSchema, default: {} }),
    __metadata("design:type", UserPhysique)
], User.prototype, "physique", void 0);
exports.User = User = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], User);
exports.UserSchema = mongoose_1.SchemaFactory.createForClass(User);
//# sourceMappingURL=user.schema.js.map