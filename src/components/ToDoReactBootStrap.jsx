import {useEffect, useState} from "react";
import { Card, InputGroup, FormControl, Button, ListGroup,  Form } from "react-bootstrap";
import React from 'react';

function ToDoReactBootStrap() {
    const [todos, setTodos] = useState([]);
    const [value, setValue] = useState("");
    const [filter, setFilter] = useState("all");

    const [editing, setEditing] = useState(null);
    const [editValue, setEditValue] = useState("");

    const addTodo = () => {
        if (!value.trim()) return;

        const newTodo = {
            id: Date.now(),
            title: value,
            completed: false,
        };

        setTodos((prev) => [...prev, newTodo]);
        setValue("");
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
        setEditing(todo.id);
        setEditValue(todo.title);
    };

    const saveEdit = (id) => {
        setTodos((prev) =>
            prev.map((todo) =>
                todo.id === id ? { ...todo, title: editValue } : todo
            )
        );
        setEditing(null);
        setEditValue("");
    };

    return (
        <Card style={{ width: "400px", margin: "35px auto", padding: "15px" }}>
            <Card.Title className="text-center">
                To Do React-Bootstrap
            </Card.Title>

            <InputGroup className="mb-3">
                <FormControl
                    placeholder="Новая задача"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                />
                <Button onClick={addTodo}>Add</Button>
            </InputGroup>

            <ListGroup>
                {todos.map( (todo) => (
                    <ListGroup.Item key={todo.id}  className="d-flex justify-content-between align-items-center">
                        <div className="d-flex align-items-center gap-2">
                            <Form.Check checked={todo.completed}  onChange={() => toggleComplete(todo.id)}/>

                            {editing === todo.id ? (
                                <FormControl
                                    size="sm"
                                    value={editValue}
                                    onChange={(e) => setEditValue(e.target.value)} />
                            ) :
                                (
                                    <span style={{ textDecoration: todo.completed ? "line-through" : "none",}}> {todo.title} </span>
                            )}
                        </div>

                        <div>
                            {editing === todo.id ? (
                                <Button
                                    size="sm"
                                    variant="success"
                                    onClick={() => saveEdit(todo.id)}
                                >
                                    Save
                                </Button>
                            ) : (
                                <Button
                                    size="sm"
                                    variant="dark"
                                    onClick={() => startEdit(todo)}
                                >
                                    Edit
                                </Button>
                            )}

                            <Button
                                size="sm"
                                variant="danger"
                                className="ms-2"
                                onClick={() => deleteTodo(todo.id)}
                            >
                                Delete
                            </Button>
                        </div>
                    </ListGroup.Item>
                ))}
            </ListGroup>
        </Card>
    );
}
export default ToDoReactBootStrap;