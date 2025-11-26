// filters/rpc-exception.filter.ts
import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';

@Catch(RpcException)
export class RpcExceptionFilter implements ExceptionFilter {
  catch(exception: RpcException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();

    const error = exception.getError() as { code?: number; message?: string };

    // Map gRPC status codes → HTTP (https://github.com/grpc/grpc/blob/master/doc/statuscodes.md)
    const grpcToHttpStatus: Record<number, number> = {
      0: 200,   // OK
      1: 499,   // CANCELLED
      2: 500,   // UNKNOWN
      3: 400,   // INVALID_ARGUMENT
      4: 504,   // DEADLINE_EXCEEDED
      5: 404,   // NOT_FOUND
      6: 409,   // ALREADY_EXISTS
      7: 403,   // PERMISSION_DENIED
      8: 400,   // RESOURCE_EXHAUSTED
      9: 400,   // FAILED_PRECONDITION
      10: 409,  // ABORTED
      11: 400,  // OUT_OF_RANGE
      12: 501,  // UNIMPLEMENTED
      13: 500,  // INTERNAL
      14: 503,  // UNAVAILABLE
      15: 500,  // DATA_LOSS
      16: 401,  // UNAUTHENTICATED
    };

    const statusCode = grpcToHttpStatus[error.code || 13] || 500;
    const message = error.message || 'Internal server error';

    response.status(statusCode).json({
      statusCode,
      message,
      error: HttpStatus[statusCode] || 'Internal Error',
    });
  }
}