import express from 'express'
import prisma from './prisma.js'
const userRouter = express.Router()

console.log("prisma : ", prisma)

userRouter.get("/", (req, res) => {
  res.json({
    "data": ['mike', 'john']
  })
})

const app = express()

app.use('/user', userRouter)

app.listen(5070, () => {
  console.log(`listening on 5070`)
})
