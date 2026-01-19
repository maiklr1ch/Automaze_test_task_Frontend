import { FC } from "react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../ui/select";
import { Input } from "../ui/input";
import { Task } from "../../../@types/task";
import { Table } from "@tanstack/react-table";

interface ITasksFilters<TData extends Task> {
    table: Table<TData>;
}

export const TasksFilters: FC<ITasksFilters<Task>> = ({ table }) => {
    const filterValue = table.getColumn("isDone")?.getFilterValue() as
        | boolean
        | undefined;

    return (
        <div className="flex items-center py-4 text-white gap-2">
            <span className="text-md">Пошук за назвою:</span>
            <Input
                placeholder="введіть частину назви..."
                className="bg-white text-black py-2 px-3 max-w-80"
                value={
                    (table.getColumn("name")?.getFilterValue() as string) ?? ""
                }
                onChange={(event) =>
                    table.getColumn("name")?.setFilterValue(event.target.value)
                }
            />

            <span className="text-md">Відображати задачі:</span>
            <Select
                value={
                    filterValue === undefined
                        ? "all"
                        : filterValue
                        ? "done"
                        : "undone"
                }
                onValueChange={(value) => {
                    table
                        .getColumn("isDone")
                        ?.setFilterValue(
                            value === "all"
                                ? undefined
                                : value === "done"
                                ? true
                                : false
                        );
                }}
            >
                <SelectTrigger className="bg-white text-black w-48 mr-4">
                    <SelectValue placeholder="Усі" />
                </SelectTrigger>

                <SelectContent>
                    <SelectItem value="all">Усі</SelectItem>
                    <SelectItem value="done">Тільки виконані</SelectItem>
                    <SelectItem value="undone">Тільки невиконані</SelectItem>
                </SelectContent>
            </Select>
        </div>
    );
};
