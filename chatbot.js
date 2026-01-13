const express = require('express');
const mysql = require('mysql2');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

// MySQL connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'YOUR_PASSWORD',
    database: 'chatbot2'
});

db.connect(err => {
    if (err) throw err;
    console.log('MySQL Connected');
});


const responses = {
    "hello": "Hi there! How can I help you today?",
    "how are you": "I'm doing great, thanks for asking!",
    "what is your name": "I'm a Node.js chatbot.",
    "help": "Sure! Tell me what you need help with.",
    "time": () => `The current time is ${new Date().toLocaleTimeString()}.`,
    "date": () => `Today's date is ${new Date().toLocaleDateString()}.`,
    "goodbye": "Goodbye! Have a great day!",
    "thanks": "You're welcome!",
    "who made you": "I was made using Node.js and MySQL."
};

app.get('/', (req, res) => {
    res.render('index', { user: null, bot: null });
});

app.post('/chat', (req, res) => {
    const userMessage = req.body.message.toLowerCase().trim();
    let botResponse = responses[userMessage];

    if (typeof botResponse === 'function') {
        botResponse = botResponse();
    }

    if (!botResponse) {
        botResponse = "I don’t understand.";
    }


    db.query(
        'INSERT INTO messages (user_message, bot_response) VALUES (?, ?)',
        [userMessage, botResponse]
    );

    res.render('index', {
        user: userMessage,
        bot: botResponse
    });
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
