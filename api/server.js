require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors({ origin: "http://localhost:4200" }));
app.use(express.json());

app.use("/api/locales", require("./routes/locales"));

mongoose
	.connect(process.env.MONGO_URI)
	.then(() => {
		console.log("MongoDB conectado");
		app.listen(process.env.PORT, () =>
			console.log(`API en puerto ${process.env.PORT}`),
		);
	})
	.catch((err) => console.error(err));
