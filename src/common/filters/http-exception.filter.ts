import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message: string | string[] = 'Internal server error';

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const res = exception.getResponse();
      if (typeof res === 'string') {
        message = res;
      } else if (typeof res === 'object' && res !== null && 'message' in res) {
        const raw = (res as { message: string | string[] }).message;
        message = raw;
      }
    } else if (this.isCastError(exception)) {
      status = HttpStatus.NOT_FOUND;
      message = 'Record not found';
    }

    const normalizedMessage = Array.isArray(message)
      ? message.join('; ')
      : message;

    response.status(status).json({
      statusCode: status,
      message: normalizedMessage,
    });
  }

  private isCastError(exception: unknown): boolean {
    return (
      typeof exception === 'object' &&
      exception !== null &&
      'name' in exception &&
      (exception as { name: string }).name === 'CastError'
    );
  }
}
