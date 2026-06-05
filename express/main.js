import express from 'express'
const userRouter = express.Router()

userRouter.get("/", (req, res) => {
  res.json({
    "data": ['mike', 'john']
  })
})

const app = express()

app.use('/user', userRouter)

app.listen(5060, () => {
  console.log(`listening on 5060`)
})
