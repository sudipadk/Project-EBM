// only used in passport auths for error name
class LoginError extends Error {
  constructor(
    public staticCode: number,
    public message: string = "Something Went Wrong",
    public errors: any[] = [],
    public stack: string = ""
  ) {
    super(message);

    this.name = "LoginError";

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export { LoginError };
