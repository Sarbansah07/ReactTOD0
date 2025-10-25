import { useState } from "react";
import { Plus, Trash2, CheckCircle2, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

const todoFormSchema = z.object({
  text: z.string().trim().min(1, "Task cannot be empty"),
});

type TodoFormValues = z.infer<typeof todoFormSchema>;

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);

  const form = useForm<TodoFormValues>({
    resolver: zodResolver(todoFormSchema),
    defaultValues: {
      text: "",
    },
  });

  const addTodo = (values: TodoFormValues) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text: values.text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
    form.reset();
  };

  const removeTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const activeTodosCount = todos.filter((todo) => !todo.completed).length;

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-2xl mx-auto px-4 md:px-6 pt-8 md:pt-12 pb-8">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle2 className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-semibold text-foreground">My Tasks</h1>
          </div>
          <p className="text-xs text-muted-foreground" data-testid="text-task-counter">
            {activeTodosCount} {activeTodosCount === 1 ? "task" : "tasks"} remaining
          </p>
        </header>

        {/* Input Section */}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(addTodo)} className="flex gap-2 mb-6">
            <FormField
              control={form.control}
              name="text"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormControl>
                    <Input
                      placeholder="Add a new task..."
                      {...field}
                      className="h-12 px-4 text-base shadow-sm"
                      data-testid="input-todo"
                      aria-label="Add new task"
                    />
                  </FormControl>
                  <FormMessage data-testid="error-todo-input" />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              size="default"
              className="h-12 px-4"
              data-testid="button-add-todo"
              aria-label="Add task"
            >
              <Plus className="w-5 h-5" />
            </Button>
          </form>
        </Form>

        {/* Todo List */}
        <div className="space-y-2">
          {todos.length === 0 ? (
            <div className="py-12 text-center" data-testid="empty-state">
              <div className="mb-4 flex justify-center">
                <CheckCircle2 className="w-16 h-16 text-muted-foreground opacity-30" />
              </div>
              <p className="text-lg font-medium text-muted-foreground" data-testid="text-empty-message">
                No tasks yet. Add one above!
              </p>
            </div>
          ) : (
            todos.map((todo) => (
              <Card
                key={todo.id}
                className="p-4 shadow-sm hover:shadow-md transition-shadow duration-200"
                data-testid={`card-todo-${todo.id}`}
              >
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => toggleTodo(todo.id)}
                    className="flex-shrink-0 hover-elevate active-elevate-2 rounded-md"
                    data-testid={`button-toggle-${todo.id}`}
                    aria-label={`Mark task as ${todo.completed ? "incomplete" : "complete"}`}
                  >
                    {todo.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    ) : (
                      <Circle className="w-5 h-5 text-muted-foreground" />
                    )}
                  </button>
                  <span
                    className={`flex-1 text-base ${
                      todo.completed
                        ? "line-through opacity-50 text-muted-foreground"
                        : "text-foreground"
                    }`}
                    data-testid={`text-todo-${todo.id}`}
                  >
                    {todo.text}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeTodo(todo.id)}
                    className="ml-auto flex-shrink-0"
                    data-testid={`button-delete-${todo.id}`}
                    aria-label={`Delete task: ${todo.text}`}
                  >
                    <Trash2 className="w-4 h-4 text-muted-foreground" />
                  </Button>
                </div>
              </Card>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
