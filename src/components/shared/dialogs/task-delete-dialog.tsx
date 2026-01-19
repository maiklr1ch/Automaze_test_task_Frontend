
import { Dispatch, FC, SetStateAction } from "react";
import { Task } from "../../../../@types/task";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Api } from "../../../../services/api-client";

interface ITaskDeleteDialog {
    task: Task;
    setSelectedTask: Dispatch<SetStateAction<Task | null>>;
    isOpen: boolean;
    setIsOpen: Dispatch<SetStateAction<boolean>>;
    setTasks: Dispatch<SetStateAction<Task[]>>;
}

export const TaskDeleteDialog: FC<ITaskDeleteDialog> = ({
    isOpen,
    task,
    setIsOpen,
    setTasks
}) => {
    async function handleDelete() {
      setIsOpen(false);
      Api.tasks.remove(task.id).then(setTasks);
    }

    return (
        <AlertDialog open={isOpen} onOpenChange={(open) => {
            setIsOpen(open);
        }}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>
                        Ви впeвнені що хочете видалити завдання {task.name}?
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                        Цю дію не можна скасувати. Це назавжди видалить ваше
                        завдання та видалить ваші дані з наших серверів.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel onClick={() => setIsOpen(false)}>Скасувати</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDelete}>Так, видалити</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
};
