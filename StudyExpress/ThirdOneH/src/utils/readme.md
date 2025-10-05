*AsyncHandler - Simplifies error handling for asynchronous route handlers | Wraps asynchronous functions, catches errors, and passes them to the next middleware | Used in route definitions to handle asynchronous errors.

*ApiResponse - Standardizes the structure of API responses | Encapsulates status code, data, message, and success flag | Used to send consistent responses to clients.
  
*ApiError - Custom error handling for API-related errors | Includes status code, message, specific errors, and stack trace | Used to throw and handle errors within the application.

<!-- Conclusion -->
asyncHandler is primarily focused on managing asynchronous errors in route handlers.
ApiResponse is designed for structuring successful API responses.
ApiError is utilized for creating structured error responses for API errors.