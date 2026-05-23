const mongoose = require("mongoose");

const localSchema = new mongoose.Schema(
	{
		nombre: { type: String, required: true, trim: true },
		categoria: { type: String, enum: ["restaurante", "cafe", "bar", "otro"] },
		descripcion: { type: String, maxlength: 400 },
		calificacion: { type: Number, min: 1, max: 5, default: 3 },
		horario: { type: String },
		telefono: { type: String },
		imagen: { type: String },
		ubicacion: {
			// GeoJSON Point
			type: {
				type: String,
				enum: ["Point"],
				required: true,
			},
			coordinates: {
				// [longitud, latitud]
				type: [Number],
				required: true,
			},
		},
		activo: { type: Boolean, default: true },
	},
	{ timestamps: true },
);

// Indice geoespacial obligatorio para $near
localSchema.index({ ubicacion: "2dsphere" });

module.exports = mongoose.model("Local", localSchema);
