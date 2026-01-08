import { useEffect, useState } from "react";
import { Container, TextField, Button, Checkbox, IconButton, List, ListItem, ListItemText } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";

function TodoMui() {

    const [todos, setTodos] = useState([]);
    const [text, setText] = useState("");
    const [editId, setEditId] = useState(null);
    const [editText, setEditText] = useState("");

    useEffect(() => {
        const savedTodos = JSON.parse(localStorage.getItem("todos"));
        if (savedTodos) {
            setTodos(savedTodos);
        }
    }, []);


    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);


    const addTodo = () => {
        if (!text.trim()) return;

        const newTodo = {
            id: Date.now(),
            title: text,
            completed: false,
        };

        setTodos((prev) => [...prev, newTodo]);
        setText("");
    };

    const deleteTodo = (id) => {
        setTodos((prev) => prev.filter((todo) => todo.id !== id));
    };


    const toggleComplete = (id) => {
        setTodos((prev) =>
            prev.map((todo) =>
                todo.id === id
                    ? { ...todo, completed: !todo.completed }
                    : todo
            )
        );
    };

    const startEdit = (todo) => {
        setEditId(todo.id);
        setEditText(todo.title);
    };

    const saveEdit = (id) => {
        setTodos((prev) =>
            prev.map((todo) =>
                todo.id === id ? { ...todo, title: editText } : todo
            )
        );
        setEditId(null);
        setEditText("");
    };


    return (
        <Container maxWidth="150" sx={{ mt: 10  }} >
            <h2>Todo List (MUI)</h2>

            <TextField
                fullWidth
                label="Новая задача"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />

            <Button fullWidth variant="contained" sx={{ marginTop: 2  }} onClick={addTodo}>Добавить</Button>
            <List>
                {todos.map((todo) => (
                    <ListItem
                        key={todo.id}
                        secondaryAction={
                            <>
                                {editId === todo.id ? (
                                    <IconButton onClick={() => saveEdit(todo.id)}>
                                        <SaveIcon />
                                    </IconButton>
                                ) : (
                                    <IconButton onClick={() => startEdit(todo)}>
                                        <EditIcon />
                                    </IconButton>
                                )}

                                <IconButton onClick={() => deleteTodo(todo.id)}>
                                    <DeleteIcon />
                                </IconButton>
                            </>
                        }
                    >
                        <Checkbox
                            checked={todo.completed}
                            onChange={() => toggleComplete(todo.id)}
                        />

                        {editId === todo.id ? (
                            <TextField
                                size="small"
                                value={editText}
                                onChange={(e) => setEditText(e.target.value)}
                            />
                        ) : (
                            <ListItemText
                                primary={todo.title}
                                sx={{
                                    textDecoration: todo.completed ? "line-through" : "none",
                                    opacity: todo.completed ? 0.6 : 1,
                                }}
                            />
                        )}
                    </ListItem>
                ))}
            </List>
        </Container>
    );
}

export default TodoMui;
