import type { VisitResult } from "typescript";

export interface Task {
    id: number;
    assignTo: string;
    department: string;
    title: string;
    status: string;
    dateCompleted: string;
    ownerID: number;
    edit(prop: keyof Task, newProp: string | number): void;
}

export interface Schedule {
    id: number;
    employee: string;
    department: string;
    tasks: Task[];
    tasksTotal: number;
    tasksCompleted: number;
    status: string
    edit(prop: keyof Schedule, newProp: string | number | Task): void;
    create(data: JSON): void;
    delete(taskID: number): void;
    getAll():void
    get(taskID: number): void;
}
