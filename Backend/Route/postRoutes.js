
import express from "express";
import {postController}  from "../Controller/postController.js"

const postRoutes = express.Router();

postRoutes.post('/postshops', postController);

export default postRoutes
//http://localhost:3000/api/postshops