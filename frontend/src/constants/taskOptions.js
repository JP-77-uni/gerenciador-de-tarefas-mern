export const STATUS_OPTIONS = [
    { value: "pendente", label: "Pendente" },
    { value: "concluída", label: "Concluída" }
];

export const PRIORITY_OPTIONS = [
    { value: "baixa", label: "Baixa" },
    { value: "média", label: "Média" },
    { value: "alta", label: "Alta" }
];

export const CATEGORY_OPTIONS = [
    { value: "pessoal", label: "Pessoal" },
    { value: "trabalho", label: "Trabalho" },
    { value: "estudos", label: "Estudos" },
    { value: "outros", label: "Outros" }
];

export const STATUS_COLORS = {
    pendente: "gray",
    "concluída": "green"
};

export const PRIORITY_COLORS = {
    baixa: "blue",
    "média": "yellow",
    alta: "red"
};

export const CATEGORY_COLORS = {
    pessoal: "pink",
    trabalho: "purple",
    estudos: "orange",
    outros: "brown"
};

export const CATEGORY_ICONS = {
    pessoal: "🏠",
    trabalho: "💼",
    estudos: "📚",
    outros: "📌"
};

export const getOptionLabel = (options, value) => {
    const option = options.find(item => item.value === value);

    return option ? option.label : value;
};