// We will be sending a response to frontend side then we want a strandrize approach. 
// as some time we forget to send status code, message, etc.

// step 3
class ApiResponse {
    constructor(statusCode, data, message = "Success"){ // if you not provide any message then sucess message will be delivered
        this.statusCode = statusCode;
        this.data = data;
        this.message = message;
        this.success = statusCode < 400 //boolean
    }
}

export { ApiResponse }


/* 
    import express from 'express';
    import { asyncHandler } from './path/to/asyncHandler'; // Adjust the path   as necessary
    import { ApiResponse } from './path/to/ApiResponse'; // Adjust the path as  necessary

    const app = express();
    const port = process.env.PORT || 3000;

    // Simulated database function
    const fetchDataFromDatabase = async () => {
        // Simulate a successful database fetch
        return { id: 1, name: 'Sample Data' };
    };

    // Example route using asyncHandler and ApiResponse
    app.get('/api/data', asyncHandler(async (req, res) => {
        // Fetch data from the database
        const data = await fetchDataFromDatabase();

        // Create a successful response
        const response = new ApiResponse(200, data);
        res.status(response.statusCode).json(response);
    }));

    // Example route that simulates an error
    app.get('/api/error', asyncHandler(async (req, res) => {
        // Simulate an error
        throw new Error('Something went wrong!');
    }));

    // Error handling middleware
    app.use((err, req, res, next) => {
        console.error(err);
        const response = new ApiResponse(500, null, "Internal Server Error");
        res.status(response.statusCode).json(response);
    });

    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
*/