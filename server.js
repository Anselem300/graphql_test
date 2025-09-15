const dotenv = require("dotenv")
dotenv.config();
const express = require("express")
const route = require("./routes")
const mongodb = require("mongoose")

const app = express();

app.use("/", route)

const port = 3000

// Connect to database
mongodb.connect(process.env.MONGO_URL)
.then(() => {
    console.log(`Database connected succesfully.`)
})

app.listen(port, () => {
    console.log(`Server is running and listening on localhost:${port}`)
})