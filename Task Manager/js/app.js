const tm = new TaskManager();

console.log("=== CREACIÓN ===");

const tarea1 = tm.createTask(
    "Estudiar Calidad",
    "Revisar PSP y TSP",
    "Ana",
    "2026-06-30"
);

const tarea2 = tm.createTask(
    "Implementar Dashboard",
    "Crear métricas en tiempo real",
    "Carlos",
    "2026-07-05"
);

console.log(tarea1);
console.log(tarea2);

console.log("=== LISTAR ===");
console.log(tm.getAllTasks());

console.log("=== BUSCAR POR ID ===");
console.log(tm.getTaskById(1));

console.log("=== ACTUALIZAR ===");
console.log(
    tm.updateTask(1, {
        description: "Revisar PSP, TSP y SonarQube"
    })
);

console.log("=== CAMBIAR ESTADO ===");
console.log(
    tm.changeStatus(1, "En progreso")
);

console.log(
    tm.changeStatus(1, "Completada")
);

console.log("=== ESTADÍSTICAS ===");
console.log(tm.getStatistics());

console.log("=== REPORTE DE CALIDAD ===");
console.log(tm.qualityReport());