import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dispatch, FC, SetStateAction } from "react"
import { Task } from "../../../../@types/task"

interface ITaskViewDialog {
  task: Task,
  setSelectedTask: Dispatch<SetStateAction<Task | null>>,
  isOpen: boolean,
  setIsOpen: Dispatch<SetStateAction<boolean>>
}

export const TaskViewDialog: FC<ITaskViewDialog> = ({ isOpen,task,setIsOpen }) => {

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
      setIsOpen(open);
    }}>
      <form>
        <DialogContent className="sm:max-w-106">
          <DialogHeader>
            <DialogTitle>Перегляд завдання</DialogTitle>
            <DialogDescription>
              Розширена інформація про певне завдання
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="name">Назва</Label>
              <Input readOnly id="name" name="name" value={task.name} />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="desc">Опис</Label>
              <Textarea readOnly name="desc" id="desc" value={task.description}/>
            </div>
             <div className="grid gap-3">
              <Label htmlFor="dueDate">Дата виконання</Label>
              <Input readOnly id="dueDate" name="dueDate" value={task.dueDate.toLocaleString()} />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="priority">Пріоритет</Label>
              <Input readOnly type="number" min={1} max={10} step={1} id="priority" name="priority" value={task.priority} />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="done">Виконане?</Label>
              <Checkbox disabled id="done"name="done" checked={task.isDone} />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild onClick={() => setIsOpen(false)}>
              <Button variant="outline">Закрити</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
