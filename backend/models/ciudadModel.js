const mongoose = require("mongoose")

const ciudadSchema = mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, "Porfavor teclea el nombre de la ciudad"]
    },
    rating: {
      type: Number,
      required: [true, "Porfavor teclea el rating"]
    },
    razon: {
      type: String,
      required: [true, "Porfavor agrega una razon"]
    },
    imagen: {
      type: String,
      required: [true, "Porfavor agrega una imagen"]
    },
    lugaresInteres: {
      type: [String],
      required: [true, "Porfavor agrega lugares de interes"]
    },
    gastronomia: {
      type: String,
      required: [true, "Porfavor agrega la gastronomia"]
    },
    tip: {
      type: String,
      required: [true, "Porfavor agrega un tip"]
    },
    clima: {
      type: String,
      required: [true, "Porfavor agrega el clima"]
    },
    transporte: {
      type: String,
      required: [true, "Porfavor agrega el transporte"]
    }
  },
  {
    timestamps: true
  }
)

module.exports = mongoose.model("Ciudad", ciudadSchema)