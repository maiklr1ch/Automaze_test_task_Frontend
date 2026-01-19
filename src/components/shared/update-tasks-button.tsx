import { FC } from 'react';
import { Button } from '../ui';
import { cn } from '@/lib';
import { RefreshCcw } from 'lucide-react';

interface IUpdateTasksButton {
  className?: string;
  onClick: () => void;
}

export const UpdateTasksButton: FC<IUpdateTasksButton> = ({ className, onClick   }) => {
  return (
    <Button variant="outline" className={cn(className, "cursor-pointer mt-4 flex gap-2 items-center")} onClick={onClick}>
      <RefreshCcw className="w-5 h-5" />
      Оновити список
    </Button>
  );
}

export default UpdateTasksButton