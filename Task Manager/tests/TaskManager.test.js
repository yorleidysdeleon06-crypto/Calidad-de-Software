describe('TaskManager', () => {

    let taskManager;

    beforeEach(() => {
        localStorage.clear();
        taskManager = new TaskManager();
    });

    test('Debe crear una tarea correctamente', () => {

        const result = taskManager.createTask(
            'Estudiar Calidad',
            'Revisar PSP y TSP',
            'Ana',
            '2026-06-30'
        );

        expect(result.success).toBe(true);
        expect(result.task.title).toBe('Estudiar Calidad');
        expect(result.task.status).toBe('Pendiente');
    });

    test('No debe permitir crear tareas sin título', () => {

        const result = taskManager.createTask('');

        expect(result.success).toBe(false);
        expect(result.message).toBe('El título es obligatorio');
    });

    test('Debe obtener una tarea por ID', () => {

        const task = taskManager.createTask(
            'Prueba',
            'Descripción',
            'Juan',
            '2026-06-30'
        );

        const result = taskManager.getTaskById(task.task.id);

        expect(result.title).toBe('Prueba');
    });

    test('Debe actualizar una tarea', () => {

        const task = taskManager.createTask(
            'Tarea Inicial',
            'Descripción',
            'Juan',
            '2026-06-30'
        );

        const updated = taskManager.updateTask(
            task.task.id,
            {
                title: 'Tarea Actualizada'
            }
        );

        expect(updated.success).toBe(true);
        expect(updated.task.title).toBe('Tarea Actualizada');
    });

    test('Debe eliminar una tarea existente', () => {

        const task = taskManager.createTask(
            'Eliminar',
            '',
            'Juan',
            '2026-06-30'
        );

        const result = taskManager.deleteTask(task.task.id);

        expect(result).toBe(true);
    });

    test('Debe cambiar estado a En progreso', () => {

        const task = taskManager.createTask(
            'Desarrollo',
            '',
            'Ana',
            '2026-06-30'
        );

        const result = taskManager.changeStatus(
            task.task.id,
            'En progreso'
        );

        expect(result.success).toBe(true);
        expect(result.task.status).toBe('En progreso');
    });

    test('Debe cambiar estado a Completada', () => {

        const task = taskManager.createTask(
            'Finalizar proyecto',
            '',
            'Carlos',
            '2026-06-30'
        );

        const result = taskManager.changeStatus(
            task.task.id,
            'Completada'
        );

        expect(result.success).toBe(true);
        expect(result.task.status).toBe('Completada');
        expect(result.task.completedAt).not.toBeNull();
    });

    test('Debe generar estadísticas correctamente', () => {

        taskManager.createTask(
            'Tarea 1',
            '',
            'Ana',
            '2026-06-30'
        );

        taskManager.createTask(
            'Tarea 2',
            '',
            'Carlos',
            '2026-06-30'
        );

        const stats = taskManager.getStatistics();

        expect(stats.total).toBe(2);
        expect(stats.pendientes).toBe(2);
    });

    test('Debe generar reporte de calidad', () => {

        taskManager.createTask(
            'Tarea Calidad',
            '',
            'Ana',
            '2026-06-30'
        );

        const report = taskManager.qualityReport();

        expect(report.cobertura).toBe('90%');
        expect(report.complejidad).toBe(3.5);
    });

});