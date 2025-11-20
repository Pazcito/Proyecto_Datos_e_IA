// ========== BASE DE DATOS DE DEPORTES ==========
export const deportesDB = {
    "Ajedrez": {
        categorias: ["Competencias individuales", "Técnica", "Estrategia"],
        horarios: [
            { dia: "Lunes y miércoles", hora: "4:00 p.m. a 6:00 p.m.", turno: "Tarde" },
            { dia: "Viernes", hora: "2:00 p.m. a 4:00 p.m.", turno: "Tarde" }
        ]
    },
    "Baloncesto": {
        categorias: ["Trabajo en equipo", "Condición física", "Resistencia", "Coordinación", "Agilidad", "Fuerza", "Estrategia"],
        horarios: [
            { dia: "Martes y jueves", hora: "6:00 p.m. a 8:00 p.m.", turno: "Noche" },
            { dia: "Sábado", hora: "9:00 a.m. a 11:00 a.m.", turno: "Mañana" }
        ]
    },
    "Fútbol": {
        categorias: ["Trabajo en equipo", "Condición física", "Resistencia", "Agilidad", "Fuerza", "Estrategia"],
        horarios: [
            { dia: "Lunes, miércoles y viernes", hora: "6:00 a.m. a 8:00 a.m.", turno: "Mañana" },
            { dia: "Sábado", hora: "3:00 p.m. a 5:00 p.m.", turno: "Tarde" }
        ]
    },
    "Natación": {
        categorias: ["Competencias individuales", "Condición física", "Resistencia", "Técnica", "Fuerza", "Estiramiento y relajación"],
        horarios: [
            { dia: "Lunes y miércoles", hora: "7:00 a.m. a 9:00 a.m.", turno: "Mañana" },
            { dia: "Martes y jueves", hora: "5:00 p.m. a 7:00 p.m.", turno: "Tarde" }
        ]
    },
    "Porrismo": {
        categorias: ["Trabajo en equipo", "Coordinación", "Fuerza", "Técnica", "Baile / Ritmo"],
        horarios: [
            { dia: "Martes y jueves", hora: "4:00 p.m. a 6:00 p.m.", turno: "Tarde" },
            { dia: "Sábado", hora: "10:00 a.m. a 12:00 p.m.", turno: "Mañana" }
        ]
    },
    "Rumba Aeróbica": {
        categorias: ["Condición física", "Coordinación", "Baile / Ritmo"],
        horarios: [
            { dia: "Lunes, miércoles y viernes", hora: "5:00 p.m. a 6:00 p.m.", turno: "Tarde" },
            { dia: "Sábado", hora: "8:00 a.m. a 9:00 a.m.", turno: "Mañana" }
        ]
    },
    "Rugby": {
        categorias: ["Trabajo en equipo", "Condición física", "Resistencia", "Agilidad", "Fuerza", "Estrategia"],
        horarios: [
            { dia: "Martes y jueves", hora: "6:00 p.m. a 8:00 p.m.", turno: "Noche" },
            { dia: "Domingo", hora: "8:00 a.m. a 10:00 a.m.", turno: "Mañana" }
        ]
    },
    "Runners": {
        categorias: ["Competencias individuales", "Condición física", "Resistencia"],
        horarios: [
            { dia: "Martes y jueves", hora: "6:00 a.m. a 7:00 a.m.", turno: "Mañana" },
            { dia: "Sábado", hora: "6:30 a.m. a 8:00 a.m.", turno: "Mañana" }
        ]
    },
    "Taekwondo": {
        categorias: ["Competencias individuales", "Condición física", "Coordinación", "Agilidad", "Fuerza", "Técnica"],
        horarios: [
            { dia: "Lunes, miércoles y viernes", hora: "6:00 p.m. a 7:30 p.m.", turno: "Noche" },
            { dia: "Sábado", hora: "2:00 p.m. a 3:30 p.m.", turno: "Tarde" }
        ]
    },
    "Tenis de campo": {
        categorias: ["Competencias individuales", "Coordinación", "Agilidad", "Técnica", "Estrategia"],
        horarios: [
            { dia: "Martes y jueves", hora: "3:00 p.m. a 5:00 p.m.", turno: "Tarde" },
            { dia: "Sábado", hora: "7:00 a.m. a 9:00 a.m.", turno: "Mañana" }
        ]
    },
    "Tenis de mesa": {
        categorias: ["Competencias individuales", "Coordinación", "Agilidad", "Técnica", "Estrategia"],
        horarios: [
            { dia: "Lunes y miércoles", hora: "2:00 p.m. a 4:00 p.m.", turno: "Tarde" },
            { dia: "Viernes", hora: "4:00 p.m. a 6:00 p.m.", turno: "Tarde" }
        ]
    },
    "Ultimate": {
        categorias: ["Trabajo en equipo", "Condición física", "Resistencia", "Coordinación", "Agilidad", "Estrategia"],
        horarios: [
            { dia: "Martes y jueves", hora: "4:00 p.m. a 6:00 p.m.", turno: "Tarde" },
            { dia: "Domingo", hora: "9:00 a.m. a 11:00 a.m.", turno: "Mañana" }
        ]
    },
    "Voleibol": {
        categorias: ["Trabajo en equipo", "Condición física", "Coordinación"],
        horarios: [
            { dia: "Lunes y miércoles", hora: "7:00 p.m. a 9:00 p.m.", turno: "Noche" },
            { dia: "Sábado", hora: "11:00 a.m. a 1:00 p.m.", turno: "Tarde" }
        ]
    },
    "Yoga": {
        categorias: ["Competencias individuales", "Técnica", "Estiramiento y relajación"],
        horarios: [
            { dia: "Martes y jueves", hora: "7:00 a.m. a 8:00 a.m.", turno: "Mañana" },
            { dia: "Viernes", hora: "5:00 p.m. a 6:00 p.m.", turno: "Tarde" }
        ]
    }
};

// CORREGIDO: Ahora coincide con los aspectos del formulario HTML
export const aspectosToCategorias = {
    "Trabajo en equipo": ["Trabajo en equipo"],
    "Competencias individuales": ["Competencias individuales"],
    "Condición física": ["Condición física"],
    "Resistencia": ["Resistencia"],
    "Coordinación": ["Coordinación"],
    "Agilidad": ["Agilidad"],
    "Fuerza": ["Fuerza"],
    "Técnica": ["Técnica"],
    "Estrategia": ["Estrategia"],
    "Baile / Ritmo": ["Baile / Ritmo"],
    "Estiramiento y relajación": ["Estiramiento y relajación"]
};