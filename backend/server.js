const express = require("express")
const colors = require("colors")
const cors = require("cors")
const dotenv = require("dotenv").config()
const connectDB = require("./config/db")
const { errorHandler } = require("./middleware/errorMiddleware")

connectDB()

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: false }))

app.get("/", (req, res) => {
  res.status(200).json({ mensaje: "API de Descubre Suiza funcionando" })
})

app.use("/api/ciudades", require("./routes/ciudadesRoutes"))

app.use(errorHandler)

const port = process.env.PORT || 5000

app.listen(port, () => {
  console.log(`Servidor corriendo en el puerto ${port}`.yellow.bold)
})