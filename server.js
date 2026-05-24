require('dotenv').config();

const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();

app.use(express.static('public'));

app.get('/api/vuelos', async (req, res) => {

    try {

        const codigo = req.query.codigo || '';

        let url =
            `https://api.aviationstack.com/v1/flights?access_key=${process.env.AVIATION_KEY}`;

        if (codigo) {
            url += `&flight_iata=${codigo}`;
        }

        console.log(url);

        const respuesta = await axios.get(url);

        res.json(respuesta.data);

    }
    catch (error) {

        console.log("ERROR COMPLETO:");

        console.log(error.response?.data);

        console.log(error.message);

        res.status(500).json({
            error: error.message
        });

    }

});

app.listen(3000, () => {
    console.log("Servidor iniciado");
});