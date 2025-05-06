import TaskList from "../components/TaskList";



export default function taskPage() {
    return(
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-4">Task</h1>
            <TaskList />
        </div>
    )
}

