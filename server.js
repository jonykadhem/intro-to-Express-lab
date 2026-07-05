// to import express packege and morgan to our server
const express = require('express')
const morgan = require('morgan')

const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
];

const shoes = [
    { name: "Birkenstocks", price: 50, type: "sandal" },
    { name: "Air Jordans", price: 500, type: "sneaker" },
    { name: "Air Mahomeses", price: 501, type: "sneaker" },
    { name: "Utility Boots", price: 20, type: "boot" },
    { name: "Velcro Sandals", price: 15, type: "sandal" },
    { name: "Jet Boots", price: 1000, type: "boot" },
    { name: "Fifty-Inch Heels", price: 175, type: "heel" }
];
//to use express & morgan
const app = express()
app.use(morgan('dev'))
let randome = 0

app.get('/greeting/:username', (req, res) => {
    res.send(`<h1>Greeting my lord mr.${req.params.username}</h1>`)
})
app.get('/roll/:itemNumber', (req, res) => {
    const number = req.params.itemNumber
    console.log(typeof number)
    if (Number(number)) {
        randome = Math.floor(Math.random() * number)

        res.send(`you rolled a ${randome}`)
    } else {

        res.send(`it's not a number you ideot, chose a number`)

    }
})

app.get('/collectibles/:index', (req, res) => {
    const index = req.params.index
    if (collectibles[index]) {
        res.send(`are you interested in ${collectibles[index].name} only for ${collectibles[index].price}`)

    } else {
        res.send('This item is not yet in stock. Check back soon!')
    }
})

app.get('/shoes', (req, res) => {
    let results = shoes
    if (req.query.minPrice) {
        const min = Number(req.query.minPrice)
        let min_price = results.filter(shoe => shoe.price >= min)
        results = min_price
        
    }
    if(req.query['max-price']){
        const max = Number(req.query['max-price'])
        let max_price = results.filter(shoe => shoe.price <= max)
        results = max_price
        
    }
    if (req.query.type) {
        results = results.filter(shoe => shoe.type === req.query.type)
        
    }
    
    res.send(results)

})


app.listen(3000, function () {
    console.log('Listening on port 3000')
})