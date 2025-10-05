// we are going to make multiple get and post request. so there are possibility of failure of that request.

// So we want to wrap our request into try-catch block. // But writing try-catch for all request we made gona make program more complicated and lengther.

// There are also a possibility of having asynchrounus request then we cannot use try-catch.

// So we are going to wrap our all request into an asynchronous handler into a simple promise. so that we can handle error easily.

// For this we use higher order function (function inside function).

// We can use npm library 'express-async-handler' to this work.

// step 3
const asyncHandler = (requestHandler) => {
    return (req, res, next) => {
        Promise.resolve(requestHandler(req, res, next)).catch((err) => next(err))
    }
}

export {asyncHandler}


/* // use case of it:

    import express from 'express';
    import { asyncHandler } from './path/to/asyncHandler'; // Adjust the path as necessary

    const app = express();
    const port = process.env.PORT || 3000;

    // Example of an asynchronous route handler
    app.get('/api/data', asyncHandler(async (req, res) => {
        // Simulate an asynchronous operation, e.g., fetching data from a database
        const data = await fetchDataFromDatabase(); // Assume this is a function that fetches   data
        res.json(data);
    }));

    // Error handling middleware
    app.use((err, req, res, next) => {
        console.error(err);
        res.status(500).json({ message: 'Internal Server Error' });
    });

    app.listen(port, () => {
     console.log(`Server is running on port ${port}`);
    });
*/