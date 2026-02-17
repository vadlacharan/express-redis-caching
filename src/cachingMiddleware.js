import { redisClient } from "../lib/redisClient.js"
import { app } from "./index.js"
export const cacheMiddleware = async ( req, res, next) =>{
    const productId = await req.params.productId

    const data = await redisClient.get(productId)
    
    
    if ( data !== null){
        console.log("cached data")
        res.json(JSON.parse(data))
    }else{

        next()
    }
}

