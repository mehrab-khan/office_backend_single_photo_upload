import officerModel from "../model/dbModel.js";

const getAllData = async (req, res)=>{
    try{
        const getData = await officerModel.find({})
        res.status(200).json(getData)
    }
    catch{
        res.status(500).send("Server Error")
    }
}

const createNewData = async (req, res)=>{
    try{
        const {name, uid, phone} = req.body
        const newUser = new officerModel({
            name : name,
            uid : uid,
            phone : phone,
            image: req.file.filename
        })
        if(newUser){
            await newUser.save()
            console.log("New User Data Created")
        }
        res.status(201).json(newUser)
    }
    catch{
        res.status(500).send("Server Error")
    }
}

const readById = async (req, res)=>{
    try{
        const data = officerModel.findById(req.params.id)
        res.status(200).json(data)
    }
    catch{
        res.status(500).send("Server Error")
    }
}

const deleteById = async (req, res) => {
    try{
        const data = officerModel.findByIdAndDelete(req.params.id)
        res.status(200).json(data)
    }
    catch{
        res.status(500).send("Server Error")
    }
}

const updateById = async (req, res) => {
    try{
        const data = officerModel.findByIdAndUpdate(req.params.id, req.body, {new : true})
        res.status(200).json(data)
    }
    catch{
        res.status(500).send("Server Error")
    }
}

export {getAllData, createNewData, deleteById, readById, updateById}