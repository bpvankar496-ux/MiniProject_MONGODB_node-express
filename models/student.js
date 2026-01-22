const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        min: 5
    },
    city: String
});

module.exports = mongoose.model("Student", studentSchema);