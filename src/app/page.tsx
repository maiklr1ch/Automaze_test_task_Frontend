"use client";

import { Task } from "../../@types/task";
import { useEffect, useState } from "react";
import { Api } from "../../services/api-client";
import { TasksControl, TasksTable, tasksTableColumns, UpdateTasksButton } from "@/components/shared";

export default function Home() {
    const [tasks, setTasks] = useState<Task[]>([]);

    async function fetchTasks() {
        const data = await Api.tasks.fetchAll();
        return data
    }

    useEffect(() => {
        fetchTasks().then(setTasks);
    }, [])

    return (
        <div className="container mx-auto py-10">
            <TasksControl tasks={tasks} setTasks={setTasks} />
            <TasksTable columns={tasksTableColumns} data={tasks} setTasks={setTasks} />
            <UpdateTasksButton onClick={() => fetchTasks().then(setTasks)} />
        </div>
    );
}
