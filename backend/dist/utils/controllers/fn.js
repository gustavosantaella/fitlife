"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.response = response;
const common_1 = require("@nestjs/common");
function response(success, message, data = null, error = null, statusCode = common_1.HttpStatus.OK) {
    return {
        success,
        message,
        data,
        error,
        statusCode,
    };
}
//# sourceMappingURL=fn.js.map