// 1. required setup
const express = require("express");
const app = express();
const https = require("https");
const port = 3000;

// 2. array object model
function allTodos() {
    return [{
        id: 1,
        name: "Finished writing a blogpost"
    }, {
        id: 2,
        name: "Get pizza for dinner"
    }, {
        id: 3,
        name: "Wake up at 7:30am"
    }, ];
}

// 3. routes that get data from the array
app.get("/", (req, res) => {
    res.send({
        date: new Date(),
        msg: "Greetings!"
    });
});

app.get("/todo", (req, res) => {
    res.send(allTodos());
});

app.get("/todo/:id", (req, res) => {
    const todoId = Math.abs(req.params.id);
    let todos = allTodos();
    let todo = todos.find(t => t.id === todoId);
    res.send(todo);
});

// 4. route that gets data from an external API
app.get("/joke", (req, res) => {
    const url = "https://api.chucknorris.io/jokes/random";
    https.get(url, (response) => {
        let data = ''; /* keep appending data to chunks as we receive it */
        response.on('data', (chunk) => {
            data += chunk;
        });
        response.on('end', () => {
            res.send(data);
        });
    })
});

// 5. port listener
app.listen(port, () => {
    console.log(`Listening on port => ${port}`);
});

module.exports = app;