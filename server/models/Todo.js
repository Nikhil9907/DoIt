const { text } = require('express');
const mangoose = require('mongoose');

const todoSchema = new mangoose.Schema({
    text: {type: String, required: true},
    userId: {type: mangoose.Schema.Types.ObjectId, ref: 'User', required: true},
    createdAt: {type: Date, default: Date.now}
});

const Todo = mangoose.model('Todo', todoSchema);

module.exports = Todo;