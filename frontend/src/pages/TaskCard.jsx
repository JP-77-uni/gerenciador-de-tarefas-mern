import {
    CATEGORY_COLORS,
    CATEGORY_OPTIONS,
    PRIORITY_COLORS,
    PRIORITY_OPTIONS,
    STATUS_COLORS,
    STATUS_OPTIONS,
    getOptionLabel
} from "../constants/taskOptions";

function Tag({ color, label, dot }) {
    return (
        <span className={`tag tag-${color}`}>
            {dot && <span className="tag-dot" />}
            {label}
        </span>
    );
}

function TaskCard({ task, onEdit, onDelete, onToggle }) {
    const status = task.status || "pendente";
    const priority = task.priority || "média";
    const category = task.category || "outros";
    const isDone = status === "concluída";

    return (
        <article className={`db-row ${isDone ? "is-done" : ""}`}>
            <div className="db-cell db-cell-name">
                <button
                    type="button"
                    className={`check ${isDone ? "checked" : ""}`}
                    onClick={() => onToggle(task)}
                    aria-label={isDone ? "Reabrir tarefa" : "Concluir tarefa"}
                    title={isDone ? "Reabrir tarefa" : "Concluir tarefa"}
                >
                    {isDone && "✓"}
                </button>

                <button
                    type="button"
                    className="task-text"
                    onClick={() => onEdit(task)}
                >
                    <span className="task-title">{task.title}</span>

                    {task.description && (
                        <span className="task-description">
                            {task.description}
                        </span>
                    )}
                </button>
            </div>

            <div className="db-cell">
                <Tag
                    dot
                    color={STATUS_COLORS[status]}
                    label={getOptionLabel(STATUS_OPTIONS, status)}
                />
            </div>

            <div className="db-cell">
                <Tag
                    color={PRIORITY_COLORS[priority]}
                    label={getOptionLabel(PRIORITY_OPTIONS, priority)}
                />
            </div>

            <div className="db-cell">
                <Tag
                    color={CATEGORY_COLORS[category]}
                    label={getOptionLabel(CATEGORY_OPTIONS, category)}
                />
            </div>

            <div className="db-cell db-cell-actions">
                <button
                    type="button"
                    className="row-action"
                    onClick={() => onEdit(task)}
                >
                    Editar
                </button>

                <button
                    type="button"
                    className="row-action danger"
                    onClick={() => onDelete(task._id)}
                >
                    Excluir
                </button>
            </div>
        </article>
    );
}

export default TaskCard;