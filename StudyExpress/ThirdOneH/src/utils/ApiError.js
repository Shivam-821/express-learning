// step 3
// error are so common in node js so there is a built-in class Error
class ApiError extends Error {
  constructor(
    statusCode,
    message = "Something went wrong",
    errors = [],
    stack = "" // where the error are.
  ) {
    super(message); // calls the parent class constructor
    this.statusCode = statusCode;
    this.data = null;
    this.message = message;
    this.success = false;
    this.errors = errors;

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export { ApiError };

/* 
  app.post('/api/data', asyncHandler(async (req, res) => {
    const { name } = req.body;

    // Simulate a validation error
    if (!name) {
        throw new ApiError(400, "Validation Error", [{ field: "name", message: "Name is required" }]);
    }

    // Simulate saving data to the database
    const newData = { id: 2, name }; // Assume this is saved successfully

    // Create a successful response
    const response = new ApiResponse(201, newData);
    res.status(response.statusCode).json(response);
  }));
*/