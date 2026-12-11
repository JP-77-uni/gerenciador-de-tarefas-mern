import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import TaskCard from "./TaskCard";
import TaskForm from "./TaskForm";

import {
    getTasks,
    createTask,
    updateTask,
    deleteTask
} from "../services/api";

import {
    CATEGORY_ICONS,
    CATEGORY_OPTIONS,
    PRIORITY_OPTIONS
} from "../constants/taskOptions";

const STATUS_VIEWS = [
    { value: "todas", label: "Todas as tarefas", icon: "📋" },
    { value: "pendente", label: "Pendentes", icon: "⏳" },
    { value: "concluída", label: "Concluídas", icon: "✅" }
];

function SidebarItem({ icon, label, count, active, onClick }) {
    return (
        <button
            type="button"
            className={`sidebar-item ${active ? "active" : ""}`}
            onClick={onClick}
        >
            <span className="sidebar-icon">{icon}</span>

            <span className="sidebar-label">{label}</span>

            {count !== undefined && (
                <span className="sidebar-count">{count}</span>
            )}
        </button>
    );
}

function Dashboard() {
    const navigate = useNavigate();

    const [tasks, setTasks] = useState([]);
    const [editingTask, setEditingTask] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [error, setError] = useState("");
    const [filter, setFilter] = useState("todas");
    const [priorityFilter, setPriorityFilter] = useState("todas");
    const [categoryFilter, setCategoryFilter] = useState("todas");
    const [search, setSearch] = useState("");

    const user = JSON.parse(
        localStorage.getItem("user") || "{}"
    );

    const userName = user.name || "usuário";

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    const loadTasks = async () => {
        try {
            const data = await getTasks();
            setTasks(data);
            setError("");
        } catch (error) {
            if (
                error.message.toLowerCase().includes("token")
            ) {
                handleLogout();
                return;
            }

            setError(error.message);
        }
    };

    useEffect(() => {
        if (!localStorage.getItem("token")) {
            navigate("/");
            return;
        }

        loadTasks();
    }, [navigate]);

    const counts = useMemo(() => ({
        todas: tasks.length,
        pendente: tasks.filter(
            task => task.status === "pendente"
        ).length,
        concluída: tasks.filter(
            task => task.status === "concluída"
        ).length
    }), [tasks]);

    const categoryCounts = useMemo(() => {
        const result = {};

        CATEGORY_OPTIONS.forEach(option => {
            result[option.value] = tasks.filter(
                task => (task.category || "outros") === option.value
            ).length;
        });

        return result;
    }, [tasks]);

    const filteredTasks = useMemo(() => {
        return tasks.filter(task => {
            const matchesFilter =
                filter === "todas" || task.status === filter;

            const matchesPriority =
                priorityFilter === "todas" ||
                (task.priority || "média") === priorityFilter;

            const matchesCategory =
                categoryFilter === "todas" ||
                (task.category || "outros") === categoryFilter;

            const term = search.trim().toLowerCase();

            const matchesSearch =
                !term ||
                `${task.title} ${task.description || ""}`
                    .toLowerCase()
                    .includes(term);

            return (
                matchesFilter &&
                matchesPriority &&
                matchesCategory &&
                matchesSearch
            );
        });
    }, [tasks, filter, priorityFilter, categoryFilter, search]);

    const hasFilters =
        filter !== "todas" ||
        priorityFilter !== "todas" ||
        categoryFilter !== "todas" ||
        search.trim() !== "";

    const clearFilters = () => {
        setFilter("todas");
        setPriorityFilter("todas");
        setCategoryFilter("todas");
        setSearch("");
    };

    const pendingText =
        counts.pendente === 1
            ? "1 tarefa pendente"
            : `${counts.pendente} tarefas pendentes`;

    const handleNewTask = () => {
        setEditingTask(null);
        setShowForm(true);
        setError("");
    };

    const handleEdit = (task) => {
        setEditingTask(task);
        setShowForm(true);
        setError("");
    };

    const handleSave = async (taskData) => {
        try {
            if (editingTask) {
                await updateTask(editingTask._id, taskData);
            } else {
                await createTask(taskData);
            }

            setEditingTask(null);
            setShowForm(false);

            await loadTasks();
        } catch (error) {
            setError(error.message);
        }
    };

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Deseja realmente excluir esta tarefa?"
        );

        if (!confirmed) {
            return;
        }

        try {
            await deleteTask(id);
            await loadTasks();
        } catch (error) {
            setError(error.message);
        }
    };

    const handleToggleStatus = async (task) => {
        try {
            const newStatus =
                task.status === "pendente"
                    ? "concluída"
                    : "pendente";

            await updateTask(task._id, {
                status: newStatus
            });

            await loadTasks();
        } catch (error) {
            setError(error.message);
        }
    };

    return (
        <div className="notion-app">
            <aside className="sidebar">
                <div className="workspace">
                    <span className="workspace-avatar">
                        {userName.charAt(0).toUpperCase()}
                    </span>

                    <span className="workspace-name">
                        {userName}
                    </span>
                </div>

                <nav className="sidebar-nav">
                    <p className="sidebar-title">Tarefas</p>

                    {STATUS_VIEWS.map(view => (
                        <SidebarItem
                            key={view.value}
                            icon={view.icon}
                            label={view.label}
                            count={counts[view.value]}
                            active={filter === view.value}
                            onClick={() => setFilter(view.value)}
                        />
                    ))}

                    <p className="sidebar-title">Categorias</p>

                    <SidebarItem
                        icon="🗂️"
                        label="Todas as categorias"
                        count={counts.todas}
                        active={categoryFilter === "todas"}
                        onClick={() => setCategoryFilter("todas")}
                    />

                    {CATEGORY_OPTIONS.map(option => (
                        <SidebarItem
                            key={option.value}
                            icon={CATEGORY_ICONS[option.value]}
                            label={option.label}
                            count={categoryCounts[option.value]}
                            active={categoryFilter === option.value}
                            onClick={() => setCategoryFilter(option.value)}
                        />
                    ))}
                </nav>

                <button
                    type="button"
                    className="sidebar-item sidebar-logout"
                    onClick={handleLogout}
                >
                    <span className="sidebar-icon">↩</span>

                    <span className="sidebar-label">Sair</span>
                </button>
            </aside>

            <main className="page">
                <header className="page-header">
                    <div className="page-icon">✅</div>

                    <h1 className="page-title">Minhas tarefas</h1>

                    <p className="page-subtitle">
                        Olá, {userName}! Você tem {pendingText}.
                    </p>
                </header>

                {error && (
                    <p className="error">{error}</p>
                )}

                <div className="toolbar">
                    <label className="search-field">
                        <span aria-hidden="true">🔍</span>

                        <input
                            type="text"
                            placeholder="Buscar tarefa..."
                            value={search}
                            onChange={event => setSearch(event.target.value)}
                        />
                    </label>

                    <select
                        className="toolbar-select"
                        aria-label="Filtrar por prioridade"
                        value={priorityFilter}
                        onChange={event => setPriorityFilter(event.target.value)}
                    >
                        <option value="todas">Prioridade: todas</option>

                        {PRIORITY_OPTIONS.map(option => (
                            <option
                                key={option.value}
                                value={option.value}
                            >
                                {option.label}
                            </option>
                        ))}
                    </select>

                    {hasFilters && (
                        <button
                            type="button"
                            className="btn-ghost"
                            onClick={clearFilters}
                        >
                            Limpar filtros
                        </button>
                    )}

                    <button
                        type="button"
                        className="btn-primary"
                        onClick={handleNewTask}
                    >
                        + Nova tarefa
                    </button>
                </div>

                <section className="database">
                    <div className="db-header">
                        <div className="db-cell db-cell-name">Aa Nome</div>
                        <div className="db-cell">Status</div>
                        <div className="db-cell">Prioridade</div>
                        <div className="db-cell">Categoria</div>
                        <div className="db-cell" />
                    </div>

                    {filteredTasks.length === 0 ? (
                        <p className="empty-message">
                            Nenhuma tarefa encontrada.
                        </p>
                    ) : (
                        filteredTasks.map(task => (
                            <TaskCard
                                key={task._id}
                                task={task}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                                onToggle={handleToggleStatus}
                            />
                        ))
                    )}

                    <button
                        type="button"
                        className="db-new"
                        onClick={handleNewTask}
                    >
                        + Nova tarefa
                    </button>
                </section>
            </main>

            {showForm && (
                <TaskForm
                    task={editingTask}
                    onSave={handleSave}
                    onCancel={() => {
                        setShowForm(false);
                        setEditingTask(null);
                    }}
                />
            )}
        </div>
    );
}

export default Dashboard;