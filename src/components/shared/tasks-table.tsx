"use client";

import {
    ColumnDef,
    ColumnFiltersState,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getSortedRowModel,
    SortingState,
    Table as TanstackTable,
    useReactTable,
} from "@tanstack/react-table";

import {
    Button,
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui";
import { cn } from "@/lib";
import { MoreHorizontal } from "lucide-react";
import { Dispatch, SetStateAction, useState } from "react";
import { Task } from "../../../@types/task";
import { TasksFilters } from "./tasks-filters";
import { TaskDeleteDialog, TaskEditDialog, TaskViewDialog } from "./dialogs";

interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[];
    data: TData[];
    setTasks: Dispatch<SetStateAction<TData[]>>;
}

export function TasksTable<TData, TValue>({
    columns,
    data,
    setTasks,
}: DataTableProps<TData, TValue>) {
    const [selectedTask, setSelectedTask] = useState<Task | null>(null);
    const [isOpenEdit, setIsOpenEdit] = useState<boolean>(false);
    const [isOpenView, setIsOpenView] = useState<boolean>(false);
    const [isOpenDelete, setIsOpenDelete] = useState<boolean>(false);
    const [sorting, setSorting] = useState<SortingState>([]);
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
        onSortingChange: setSorting,
        getSortedRowModel: getSortedRowModel(),
        onColumnFiltersChange: setColumnFilters,
        getFilteredRowModel: getFilteredRowModel(),
        state: {
            sorting,
            columnFilters,
        },
    });

    return (
        <div>
            <TasksFilters table={table as unknown as TanstackTable<Task>} />
            <div className="overflow-hidden rounded-xs bg-black">
                <Table>
                    <TableHeader className="">
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => {
                                    return (
                                        <TableHead
                                            key={header.id}
                                            className="text-white"
                                        >
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                      header.column.columnDef
                                                          .header,
                                                      header.getContext()
                                                  )}
                                        </TableHead>
                                    );
                                })}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {table.getRowModel().rows?.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    data-state={row.getIsSelected() && "обрано"}
                                    className={cn(
                                        "text-white hover:bg-gray-800 cursor-pointer",
                                        row.getValue("isDone")
                                            ? "bg-green-700 hover:bg-green-800"
                                            : ""
                                    )}
                                    onClick={() => {
                                        setSelectedTask(row.original as Task);
                                    }}
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id}>
                                            {cell.column.id === "actions" ? (
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger
                                                        asChild
                                                    >
                                                        <Button
                                                            variant="ghost"
                                                            className="h-8 w-8 p-0"
                                                            onClick={() =>
                                                                setSelectedTask(
                                                                    row.original as Task
                                                                )
                                                            }
                                                        >
                                                            <span className="sr-only">
                                                                Відкрити меню
                                                            </span>
                                                            <MoreHorizontal className="h-4 w-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuLabel>
                                                            Дії
                                                        </DropdownMenuLabel>
                                                        <DropdownMenuItem
                                                            onClick={() =>
                                                                setIsOpenEdit(
                                                                    true
                                                                )
                                                            }
                                                        >
                                                            Редагувати задачу
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem
                                                            onClick={() =>
                                                                setIsOpenDelete(
                                                                    true
                                                                )
                                                            }
                                                        >
                                                            Видалити задачу
                                                        </DropdownMenuItem>
                                                        <DropdownMenuSeparator />
                                                        <DropdownMenuItem
                                                            onClick={() =>
                                                                setIsOpenView(
                                                                    true
                                                                )
                                                            }
                                                        >
                                                            Переглянути задачу
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            ) : (
                                                flexRender(
                                                    cell.column.columnDef.cell,
                                                    cell.getContext()
                                                )
                                            )}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell
                                    colSpan={columns.length}
                                    className="h-24 text-center text-white"
                                >
                                    Поки тут пусто
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
                {selectedTask ? (
                    <>
                        <TaskEditDialog
                            task={selectedTask}
                            setSelectedTask={setSelectedTask}
                            isOpen={isOpenEdit}
                            setIsOpen={setIsOpenEdit}
                            setTasks={
                                setTasks as Dispatch<SetStateAction<Task[]>>
                            }
                        />
                        <TaskViewDialog
                            task={selectedTask}
                            setSelectedTask={setSelectedTask}
                            isOpen={isOpenView}
                            setIsOpen={setIsOpenView}
                        />
                        <TaskDeleteDialog
                            task={selectedTask}
                            setSelectedTask={setSelectedTask}
                            isOpen={isOpenDelete}
                            setIsOpen={setIsOpenDelete}
                            setTasks={
                                setTasks as Dispatch<SetStateAction<Task[]>>
                            }
                        />
                    </>
                ) : (
                    <></>
                )}
            </div>
        </div>
    );
}
