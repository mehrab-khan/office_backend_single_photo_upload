import express from 'express'
import { getAllData, createNewData, deleteById, updateById, readById } from '../controllers/controller.js'
import { upload } from '../middleware/upload.js'
const route = express.Router()

route.get('/',getAllData)

route.post('/create', upload.single('image'), createNewData)

route.delete('/delete/:id', deleteById)

route.put('/update/:id', updateById)

route.get('/read/:id', readById)

export default route