const express = require('express')
const app = express()
const port = 3000


const postBlog = [
    {
        titolo: "Vacanza al mare",
        contenuto: "Sono stato al mare con la famiglia.",
        immagine: "",
        tags: ["sole", "mare"]
    },
    {
        titolo: "montagna",
        contenuto: "Sono stato in montagna",
        immagine: "",
        tags: ["montagna", "panorama", "viaggio"]
    },
    {
        titolo: "Lavoro",
        contenuto: "La mia giornata a lavoro",
        immagine: "",
        tags: ["lavoro", "mattina"]
    },
    {
        titolo: "Cena fuori",
        contenuto: "Cena al ristorante giapponese",
        immagine: "",
        tags: ["ramen", "sushi"]
    },
    {
        titolo: "Boh",
        contenuto: "Non so che scrivere",
        immagine: "",
        tags: ["help", "scherzo"]
    }
]

app.get('/', (req, res) => {
    res.send(`<html><body><h1>Server del mio blog</h1></body></html>`)
})

app.get('/bacheca', (req, res) => {
    res.json(postBlog)
})


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})