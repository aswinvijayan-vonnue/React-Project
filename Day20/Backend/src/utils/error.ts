export class AppError extends Error {
  statusCode: number;
  constructor(msg: string, statuCode: number) {
    super(msg);
    this.statusCode = statuCode;
  }
}

export class NotFoundError extends AppError {
  constructor(msg: string) {
    super(msg, 404);
  }
}

export class Unauthorized extends AppError {
  constructor(msg: string) {
    super(msg, 401);
  }
}

export class Forbidden extends AppError {
  constructor(msg: string) {
    super(msg, 403);
  }
}

export class Conflict extends AppError {
  constructor(msg: string) {
    super(msg, 409);
  }
}

export class ValidationError extends AppError{
    constructor(msg:string){
        super(msg,400);
    }
}
