import type { Request, Response } from "express"
import fs from "fs/promises"
import { type task } from "../interfaces/index.js"

type TaskFileShape = { task: task[] } | task[]

const normalizeTaskFile = (data: TaskFileShape): { task: task[] } => {
    if (Array.isArray(data)) {
        return { task: data }
    }

    return { task: data.task ?? [] }
}

export class TaskController {
    static getAllTask = async (req: Request, res: Response) => {
        try {
            const response = await fs.readFile('task.json', 'utf-8')
            const parsedResult: TaskFileShape = JSON.parse(response)
            const result = normalizeTaskFile(parsedResult)
            console.log(result)
            if (!response) {
                res.status(500).json({ error: "Erro al obtener los datos" })
            }
            res.status(200).json({ data: result.task })
        } catch (error) {
            res.status(500).json({ error: "Hubo unu erro al obtener las tareas" });
        }
    }

    static createNewTask = async (req: Request, res: Response) => {
        try {
            const response = await fs.readFile('task.json', 'utf-8')
            const parsedResult: TaskFileShape = JSON.parse(response)
            const result = normalizeTaskFile(parsedResult)
            const { title } = req.body;
            const taskLength = result.task.length;
            const newTask = {
                id: taskLength + 1,
                title: title,
                completed: false
            }

            result.task.push(newTask);
            await fs.writeFile('task.json', JSON.stringify(result, null, 2))
            res.status(201).json({ message: "Se crea una nueva tarea", data: result.task })
        } catch (erro) {
            res.status(501).json({ erro: "error al editar la tarea" });
        }
    }

    static deleteTask = async (req: Request, res: Response) => {
        try {
            const response = await fs.readFile('task.json', 'utf-8')
            const parsedResult: TaskFileShape = JSON.parse(response)
            const result = normalizeTaskFile(parsedResult)
            const id = Number(req.params.id)

            if (Number.isNaN(id)) {
                return res.status(400).json({ error: "El id debe ser un numero valido" })
            }

            const exists = result.task.some((task) => task.id === id)

            if (!exists) {
                return res.status(404).json({ error: "No se encontro la tarea" })
            }
            
            const updatedTask = result.task.filter((task) => {
                console.log(task.id)
                return task.id !== id
            });
            result.task = updatedTask
            await fs.writeFile('task.json', JSON.stringify(result, null, 2))
            res.status(200).json({ message: "Se elimno correctamente la tarea", data: updatedTask })
        } catch (error) {
            res.status(500).json({ error: "Error al eliminar la tarea" })
        }
    }
}