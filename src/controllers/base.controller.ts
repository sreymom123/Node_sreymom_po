export abstract class BaseController {
  protected sendSuccess(res: any, data: any, message: string = "Success") {
    return res.json({
      success: true,
      message,
      data
    });
  }

  protected sendError(res: any, message: string = "Error", status: number = 400) {
    return res.status(status).json({
      success: false,
      message
    });
  }
}