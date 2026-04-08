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
exports.ProfileController = void 0;
const common_1 = require("@nestjs/common");
const users_service_1 = require("../services/users.service");
const swagger_1 = require("@nestjs/swagger");
const fn_1 = require("../../../utils/controllers/fn");
let ProfileController = class ProfileController {
    usersService;
    constructor(usersService) {
        this.usersService = usersService;
    }
    async getProfile(id) {
        const data = await this.usersService.findOne(id);
        return (0, fn_1.response)(true, 'Perfil recuperado', data);
    }
    async updateStats(id, body) {
        const data = await this.usersService.update(id, body);
        return (0, fn_1.response)(true, 'Estadísticas del perfil actualizadas correctamente', data);
    }
};
exports.ProfileController = ProfileController;
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get profile details' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProfileController.prototype, "getProfile", null);
__decorate([
    (0, common_1.Patch)(':id/stats'),
    (0, swagger_1.ApiOperation)({ summary: 'Update physical stats (height, weight)' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], ProfileController.prototype, "updateStats", null);
exports.ProfileController = ProfileController = __decorate([
    (0, swagger_1.ApiTags)('users'),
    (0, common_1.Controller)('users/profile'),
    __metadata("design:paramtypes", [users_service_1.UsersService])
], ProfileController);
//# sourceMappingURL=profile.controller.js.map