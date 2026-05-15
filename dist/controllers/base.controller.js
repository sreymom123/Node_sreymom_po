"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseController = void 0;
class BaseController {
    sendSuccess(res, data, message = "Success") {
        return res.json({
            success: true,
            message,
            data
        });
    }
    sendError(res, message = "Error", status = 400) {
        return res.status(status).json({
            success: false,
            message
        });
    }
}
exports.BaseController = BaseController;
