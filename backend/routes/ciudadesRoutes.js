const express = require("express")
const router = express.Router()

const {
  getCiudades,
  getCiudad,
  addCiudad,
  updateCiudad,
  deleteCiudad
} = require("../controllers/ciudadesController")

router.route("/").get(getCiudades).post(addCiudad)
router.route("/:id").get(getCiudad).put(updateCiudad).delete(deleteCiudad)

module.exports = router