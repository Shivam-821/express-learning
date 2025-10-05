// to run: npm run start
// to run-after nodemon: npm run dev
// require('dotenv').config()
import "dotenv/config";
import express from "express";
import logger from "./logger.js";
import morgan from "morgan";

const app = express();
const port = process.env.PORT || 5000;

//acceptin data from frontend side:
//middleware runs before route
app.use(express.json());

const morganFormat = ":method :url :status :response-time ms";

app.use(
  morgan(morganFormat, {
    stream: {
      write: (message) => {
        const logObject = {
          mehtod: message.split(" ")[0],
          url: message.split(" ")[1],
          status: message.split(" ")[2],
          responseTime: message.split(" ")[3],
        };
        logger.info(JSON.stringify(logObject));
      },
    },
  })
);

let laptopData = [];
let nextId = 1;

// add a new laptop
app.post("/laptop", (req, res) => {
  logger.info("A Post request was  made");
  logger.warn("giving you a warning.");
  const { name, price } = req.body;
  const newLaptop = { id: nextId++, name, price };
  laptopData.push(newLaptop);
  res.status(201).send(newLaptop);
});
// as we are using array not db so if we even comeback to index.js and give space the server will restart and everthing will be gone.

// get all laptop
app.get("/laptop", (req, res) => {
  res.status(200).send(laptopData);
});

// to get a laptop with id:
app.get("/laptop/:id", (req, res) => {
  const laptop = laptopData.find((t) => t.id === parseInt(req.params.id));
  if (!laptop) {
    return res.status(404).send("laptop not found");
  }
  res.status(200).send(laptop);
});

//update laptop // business logic
app.put("/laptop/:id", (req, res) => {
  const laptop = laptopData.find((t) => t.id === parseInt(req.params.id));

  if (!laptop) {
    return res.status(404).send("laptop not found");
  }
  const { name, price } = req.body;
  laptop.name = name;
  laptop.price = price;
  res.status(200).send(laptop);
});

app.delete("/laptop/:id", (req, res) => {
  const index = laptopData.findIndex((t) => t.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).send("laptop not found");
  }
  laptopData.splice(index, 1);
  return res.status(204).send("deleted");
});

//listenin a port:
app.listen(port, () => {
  console.log(`Server is listenin at port: ${port}...`);
});
