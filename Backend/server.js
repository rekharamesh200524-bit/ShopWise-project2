import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import authRoutes from './Route/authRoutes.js'
import connect from './config/db.js'
import shopRoutes from './Route/shopRoutes.js'

import postRoutes from './Route/postRoutes.js'

dotenv.config()
await connect()
const app=express()
app.use(cors())
app.use(express.json())
app.use('/api/auth',authRoutes)
app.use('/api', shopRoutes)
app.use('/api',postRoutes)

const port =process.env.PORT || 5000

app.listen(port,()=>{
    console.log(`Server successfully running on http://localhost:${port}`);
    
})
//http://localhost:3000/api/shops
