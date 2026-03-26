import express from 'express'
import route from './routes/route.js'
import connectDB from './db/connectdb.js'
import cors from 'cors'

const port = 3000
const app = express()
const databaseUrl = process.env.DATABASE_URL||'mongodb://localhost:27017/'

//database connection
connectDB(databaseUrl)

// serve uploaded images
app.use('/uploads', express.static('uploads'))

//user cors jate server amader fetch er somoy request block na kore ( example in index.html )
app.use(cors())

//body parser init
app.use(express.json())

//route 
app.use('/api',route)

//start server
app.listen(port,()=>{
    console.log("Server is listening at port : ",port)
})
