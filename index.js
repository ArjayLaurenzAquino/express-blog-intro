const express = require('express')
const app = express()
const port = 3000


const postBlog = [
    {
        titolo: "",
        contenuto: "",
        immagine: "",
        tags: []
    },
    {
        titolo: "",
        contenuto: "",
        immagine: "",
        tags: []
    },
    {
        titolo: "",
        contenuto: "",
        immagine: "",
        tags: []
    },
    {
        titolo: "",
        contenuto: "",
        immagine: "",
        tags: []
    },
    {
        titolo: "",
        contenuto: "",
        immagine: "",
        tags: []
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