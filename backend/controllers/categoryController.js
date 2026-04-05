import { create } from "node:domain";
import Category from "../models/categoryModel.js";

import {v2 as cloudinary} from "cloudinary";
//add category

export const addCategory=async(req,res)=>{
    try{
        const {name}=req.body;
        if(!name ||!req.file) {
            return res.status(400).json({message:"Name and image is required", success: false});
        }

        const alreadyExists=await Category.findOne({name});
        if(alreadyExists) {
            return res.status(400).json({message:"Category already exists", success:false})

        }
        const result=await cloudinary.uploader.upload(req.file.path);
        const newCategory=await Category.create({
            name,
            image:result.secure_url
        })
        res.status(201).json({message:"Category added",success:true,category:newCategory})

    } catch (error) {
         console.log(error.message);
      return res.json({message:"Internal server error", success:false});
    }
} 


//getcategory

export const getAllCategories=async(req,res)=>{
    try{
        const categories=await Category.find().sort({createdAt:-1})
        res.status(200).json({success:true, categories})


} catch (error) {
     console.log(error.message);
      return res.json({message:"Internal server error", success:false});

}
}


//updatecategory

export const updateCategory=async(req,res)=>{
    try{
        const {id}=req.params;
        const {name}=req.body;

        const category=await Category.findById(id);
        if(!category) {
            return res.status(404).json({message:"Category not found", success: false});
        };

        if(req.file){
            const result=await cloudinary.uploader.upload(req.file.path);
            category.image=result.secure_url;
        }
        if(name) category.name=name;

        await category.save();

        res.status(200).json({message:"Category updated", success: true, category})

    } catch (error) {
         console.log(error.message);
      return res.json({message:"Internal server error", success:false});


    }
}

//deletecategory

export const deleteCategory=async(req,res)=>{
    try{
        const {id}=req.params;
        const category=await Category.findByIdAndDelete(id);
        if(!category)
            return res.status(404).json({message:"Category not found"});

        res.status(200).json({message:"category deleted"});

    }catch (error) {
         console.log(error.message);
      return res.json({message:"Internal server error", success:false});

    }
}

