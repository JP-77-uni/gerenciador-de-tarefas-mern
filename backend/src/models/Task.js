const mongoose = require("mongoose");

const {
    TASK_STATUS,
    TASK_PRIORITIES,
    TASK_CATEGORIES
} = require("../constants/taskOptions");

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "O título é obrigatório"],
        trim: true,
        maxlength: [100, "O título deve ter no máximo 100 caracteres"]
    },
    description: {
        type: String,
        trim: true,
        maxlength: [500, "A descrição deve ter no máximo 500 caracteres"],
        default: ""
    },
    status: {
        type: String,
        enum: {
            values: TASK_STATUS,
            message: "Status inválido"
        },
        default: "pendente"
    },
    priority: {
        type: String,
        enum: {
            values: TASK_PRIORITIES,
            message: "Prioridade inválida"
        },
        default: "média"
    },
    category: {
        type: String,
        enum: {
            values: TASK_CATEGORIES,
            message: "Categoria inválida"
        },
        default: "outros"
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Task", taskSchema);