const express = require("express");
const app = express();
app.use(express.json());

let slots = 5;
let bookings = [];

app.post('/book', (req, res) => {
    const { email, name, age } = req.body;

    if (slots === 0) {
        return res.send(`Added to waiting list`);
    }

    bookings.push({ email, name, age });
    slots = slots - 1;

    res.send(`Booking confirmed`);
});

app.get('/bookings', (req, res) => {
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
