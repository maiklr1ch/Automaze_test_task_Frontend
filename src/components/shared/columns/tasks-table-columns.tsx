"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Task } from "../../../../@types/task";
import { ArrowUpDown, Check } from "lucide-react";

export const tasksTableColumns: ColumnDef<Task>[] = [
    {
        accessorKey: "name",
        header: ({ column }) => {
            return (
                <div
                    className="flex items-center cursor-pointer"
                    onClick={() =>
                        column.toggleSorting(column.getIsSorted() === "asc")
                    }
                >
                    Назва
                    <ArrowUpDown className="ml-2 mt-1 h-4 w-4" />
                </div>
            );
        },
        cell: ({ row }) => {
            return <div className="font-bold">{row.getValue("name")}</div>;
        },
    },
    {
        accessorKey: "priority",
        header: ({ column }) => {
            return (
                <div
                    className="flex items-center cursor-pointer"
                    onClick={() =>
                        column.toggleSorting(column.getIsSorted() === "asc")
                    }
                >
                    Пріоритет
                    <ArrowUpDown className="ml-2 mt-1 h-4 w-4" />
                </div>
            );
        },
    },
    {
        accessorKey: "dueDate",
        header: ({ column }) => {
            return (
                <div
                    className="flex items-center cursor-pointer"
                    onClick={() =>
                        column.toggleSorting(column.getIsSorted() === "asc")
                    }
                >
                    Дедлайн виконання
                    <ArrowUpDown className="ml-2 mt-1 h-4 w-4" />
                </div>
            );
        },
        cell: ({ row }) => {
            const dueDate: Date = row.getValue("dueDate");

            return <div className="">{dueDate.toLocaleString()}</div>;
        },
    },
    {
        id: "isDone",
        accessorKey: "isDone",
        header: "Статус",
        cell: ({ row }) => {
            return (
                <div className="flex items-center">
                    <Check className={`h-4 w-4 ${row.getValue("isDone") ? "text-green-500" : "text-gray-300"}`} />
                    <span className="ml-2">{row.getValue("isDone") ? "Виконано" : "Не виконано"}</span>
                </div>
            );
        },
    },
    {
        id: "actions",
        header: "Меню",
    },
];
