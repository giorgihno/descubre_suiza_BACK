const asyncHandler = require("express-async-handler")
const Ciudad = require("../models/ciudadModel")

// @desc    Obtener todas las ciudades
// @route   GET /api/ciudades
// @access  Publico
const getCiudades = asyncHandler(async (req, res) => {
  const ciudades = await Ciudad.find({})
  res.status(200).json(ciudades)
})

// @desc    Obtener una ciudad por ID
// @route   GET /api/ciudades/:id
// @access  Publico
const getCiudad = asyncHandler(async (req, res) => {
  const ciudad = await Ciudad.findById(req.params.id)

  if (!ciudad) {
    res.status(404)
    throw new Error("Ciudad no encontrada")
  }

  res.status(200).json(ciudad)
})

// @desc    Crear una ciudad
// @route   POST /api/ciudades
// @access  Publico
const addCiudad = asyncHandler(async (req, res) => {
  const {
    nombre,
    rating,
    razon,
    imagen,
    lugaresInteres,
    gastronomia,
    tip,
    clima,
    transporte
  } = req.body

  if (
    !nombre ||
    rating === undefined ||
    !razon ||
    !imagen ||
    !lugaresInteres ||
    !gastronomia ||
    !tip ||
    !clima ||
    !transporte
  ) {
    res.status(400)
    throw new Error("Porfavor completa todos los campos")
  }

  const ciudad = await Ciudad.create({
    nombre,
    rating,
    razon,
    imagen,
    lugaresInteres,
    gastronomia,
    tip,
    clima,
    transporte
  })

  res.status(201).json(ciudad)
})

// @desc    Actualizar una ciudad
// @route   PUT /api/ciudades/:id
// @access  Publico
const updateCiudad = asyncHandler(async (req, res) => {
  const ciudad = await Ciudad.findById(req.params.id)

  if (!ciudad) {
    res.status(404)
    throw new Error("Ciudad no encontrada")
  }

  const ciudadActualizada = await Ciudad.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  })

  res.status(200).json(ciudadActualizada)
})

// @desc    Eliminar una ciudad
// @route   DELETE /api/ciudades/:id
// @access  Publico
const deleteCiudad = asyncHandler(async (req, res) => {
  const ciudad = await Ciudad.findById(req.params.id)

  if (!ciudad) {
    res.status(404)
    throw new Error("Ciudad no encontrada")
  }

  await Ciudad.deleteOne({ _id: req.params.id })

  res.status(200).json({ mensaje: "Ciudad eliminada correctamente" })
})

module.exports = {
  getCiudades,
  getCiudad,
  addCiudad,
  updateCiudad,
  deleteCiudad
}