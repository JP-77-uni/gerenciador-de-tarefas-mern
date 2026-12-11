import { useEffect, useRef, useState } from "react";

import {
    CATEGORY_OPTIONS,
    PRIORITY_OPTIONS,
    STATUS_OPTIONS
} from "../constants/taskOptions";

const emptyForm = {
    title: "",
    description: "",
    status: "pendente",
    priority: "média",
    category: "outros"
};

function TaskForm({ task, onSave, onCancel }) {
    const [form, setForm] = useState(emptyForm);

    const [error, setError] = useState("");

    const titleRef = useRef(null);

    useEffect(() => {
        if (task) {
            setForm({
                title: task.title || "",
                description: task.description || "",
                status: task.status || "pendente",
                priority: task.priority || "média",
                category: task.category || "outros"
            });
        } else {
            setForm(emptyForm);
        }

        setError("");
    }, [task]);

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                onCancel();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [onCancel]);

    useEffect(() => {
        const element = titleRef.current;

        if (element) {
            element.style.height = "auto";
            element.style.height = `${element.scrollHeight}px`;
        }
    }, [form.title]);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm({
            ...form,
            [name]: name === "title"
                ? value.replace(/[\r\n]+/g, " ")
                : value
        });
    };

    const handleTitleKeyDown = (event) => {
        if (event.key === "Enter") {
            event.preventDefault();
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!form.title.trim()) {
            setError("O título é obrigatório.");
            return;
        }

        if (form.title.trim().length > 100) {
            setError("O título deve ter no máximo 100 caracteres.");
            return;
        }

        if (form.description.length > 500) {
            setError("A descrição deve ter no máximo 500 caracteres.");
            return;
        }

        setError("");

        await onSave({
            title: form.title.trim(),
            description: form.description.trim(),
            status: form.status,
            priority: form.priority,
            category: form.category
        });
    };

    const handleOverlayMouseDown = (event) => {
        if (event.target === event.currentTarget) {
            onCancel();
        }
    };

    return (
        <div
            className="modal-overlay"
            onMouseDown={handleOverlayMouseDown}
        >
            <div
                className="modal"
                role="dialog"
                aria-modal="true"
                aria-label={task ? "Editar tarefa" : "Nova tarefa"}
            >
                <form onSubmit={handleSubmit}>
                    <textarea
                        ref={titleRef}
                        className="modal-title-input"
                        name="title"
                        rows="1"
                        maxLength="100"
                        placeholder="Sem título"
                        value={form.title}
                        onChange={handleChange}
                        onKeyDown={handleTitleKeyDown}
                        autoFocus
                        required
                    />

                    <div className="properties">
                        <label className="property-row">
                            <span className="property-label">Status</span>

                            <select
                                name="status"
                                value={form.status}
                                onChange={handleChange}
                            >
                                {STATUS_OPTIONS.map(option => (
                                    <option
                                        key={option.value}
                                        value={option.value}
                                    >
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label className="property-row">
                            <span className="property-label">Prioridade</span>

                            <select
                                name="priority"
                                value={form.priority}
                                onChange={handleChange}
                            >
                                {PRIORITY_OPTIONS.map(option => (
                                    <option
                                        key={option.value}
                                        value={option.value}
                                    >
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label className="property-row">
                            <span className="property-label">Categoria</span>

                            <select
                                name="category"
                                value={form.category}
                                onChange={handleChange}
                            >
                                {CATEGORY_OPTIONS.map(option => (
                                    <option
                                        key={option.value}
                                        value={option.value}
                                    >
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </label>
                    </div>

                    <textarea
                        className="modal-description"
                        name="description"
                        maxLength="500"
                        placeholder="Adicione uma descrição..."
                        value={form.description}
                        onChange={handleChange}
                    />

                    {error && (
                        <p className="error">{error}</p>
                    )}

                    <div className="modal-actions">
                        <button
                            type="button"
                            className="btn-ghost"
                            onClick={onCancel}
                        >
                            Cancelar
                        </button>

                        <button
                            type="submit"
                            className="btn-primary"
                        >
                            {task ? "Salvar alterações" : "Criar tarefa"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default TaskForm;