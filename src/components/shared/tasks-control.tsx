"use client";

import { cn } from "@/lib";
import { Dispatch, FC, SetStateAction, useState } from "react";
import { Button } from "../ui/button";
import { FileDown, FileUp, Info, ListPlus } from "lucide-react";
import { TaskCreateDialog } from "./dialogs/task-create-dialog";
import { Task } from "../../../@types/task";

interface ITasksControl {
    className?: string;
    tasks: Task[];
    setTasks: Dispatch<SetStateAction<Task[]>>;
}

export const TasksControl: FC<ITasksControl> = ({
    className,
    tasks,
    setTasks,
}) => {
    const [isOpenCreate, setIsOpenCreate] = useState<boolean>(false);

    // const handleExport = () => {

    // }

    // const handleImport = () => {

    // }

    return (
        <>
            <div
                className={cn(
                    className,
                    "flex flex-wrap justify-between w-full items-center gap-2 my-4"
                )}
            >
                <Button
                    variant="outline"
                    className="cursor-pointer"
                    onClick={() => setIsOpenCreate(true)}
                >
                    <ListPlus className="w-5 h-5" />
                    Додати нову задачу
                </Button>
                {/* <Button variant="outline" className="cursor-pointer" onClick={handleExport}>
                <FileDown className="w-5 h-5" />
                Експорт у файл
            </Button>
            <Button variant="outline" className="cursor-pointer" onClick={handleImport}>
                <FileUp className="w-5 h-5" />
                Імпорт з файлу
            </Button> */}
                <div className="flex gap-2 items-center text-gray-300 select-none cursor-pointer">
                    <Info className="w-5 h-5" />
                    Всі задачі зберігаються на сервері
                </div>
            </div>

            <TaskCreateDialog
                isOpen={isOpenCreate}
                setIsOpen={setIsOpenCreate}
                setTasks={setTasks}
            />
        </>
    );
};
