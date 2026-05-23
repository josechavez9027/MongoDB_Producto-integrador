const router = require("express").Router();
const Local = require("../models/Local");

/* ---- INSERCION: POST /api/locales ---- */
router.post("/", async (req, res) => {
	try {
		const local = new Local(req.body);
		await local.save();
		res.status(201).json(local);
	} catch (e) {
		res.status(400).json({ error: e.message });
	}
});

/* ---- CONSULTA todos: GET /api/locales ---- */
router.get("/", async (req, res) => {
	const locales = await Local.find({ activo: true }).lean();
	res.json(locales);
});

/* ---- CONSULTA por ID: GET /api/locales/:id ---- */
router.get("/:id", async (req, res) => {
	const local = await Local.findById(req.params.id);
	if (!local) return res.status(404).json({ error: "No encontrado" });
	res.json(local);
});

/* ---- CONSULTA por proximidad: GET /api/locales/cerca?lat=&lng=&km= ---- */
router.get("/cerca/geoquery", async (req, res) => {
	const { lat, lng, km = 2 } = req.query;
	const locales = await Local.find({
		activo: true,
		ubicacion: {
			$near: {
				$geometry: { type: "Point", coordinates: [+lng, +lat] },
				$maxDistance: km * 1000, // metros
			},
		},
	});
	res.json(locales);
});

/* ---- ACTUALIZACION: PUT /api/locales/:id ---- */
router.put("/:id", async (req, res) => {
	try {
		const local = await Local.findByIdAndUpdate(req.params.id, req.body, {
			new: true,
			runValidators: true,
		});
		res.json(local);
	} catch (e) {
		res.status(400).json({ error: e.message });
	}
});

/* ---- ELIMINACION logica: DELETE /api/locales/:id ---- */
router.delete("/:id", async (req, res) => {
	await Local.findByIdAndUpdate(req.params.id, { activo: false });
	res.json({ mensaje: "Local desactivado" });
});

module.exports = router;
