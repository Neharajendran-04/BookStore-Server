// import all packages

// loads .env file contents into the process.env by default 
require('dotenv').config()
const express = require("express")
const cors = require("cors")
const routes = require('./routes/allRoutes')
require('./config/db')

// create server using express package 
const  server = express()

// parse json to js content
server.use(express.json())

// enable cors in server
server.use(cors())
server.use(routes)

// handling static file/folder
server.use('/uploads', express.static('./uploads'))

// set up a port number to run server in the internet
const PORT = process.env.PORT


// start server to listen client requests to that  port / available server in internet
server.listen(PORT, () => {
  console.log("Server started...");
})

// resolve API using express
server.get('/', (req, res) => {
  res.status(200).send(`<h1>Server started and waiting for the client request</h1>`)
})








