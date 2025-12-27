import { useState } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";

export interface Todo {
  id: number;
  name: string;
}

export default function App() {
  const [todoInput, setTodoInput] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  const handleSubmitTodo = () => {
    if (!todoInput.trim()) {
      Alert.alert("Validation Error", "Todo name cannot be empty.", [
        { text: "OK", onPress: () => {} },
        { text: "Cancel", onPress: () => {} },
      ]);
      return;
    }

    if (editingTodo) {
      const updatedTodos = todos.map((todo) =>
        todo.id === editingTodo.id ? { ...todo, name: todoInput } : todo
      );

      setTodos(updatedTodos);
      setEditingTodo(null);
    } else {
      setTodos([
        ...todos,
        {
          id: Date.now(),
          name: todoInput,
        },
      ]);
    }

    setTodoInput("");
  };

  const handleEditTodo = (todo: Todo) => {
    setEditingTodo(todo);
    setTodoInput(todo.name);
  };

  const handleDeleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <TouchableWithoutFeedback
      onPress={() => {
        console.log(editingTodo);
        editingTodo && setEditingTodo(null);
        Keyboard.dismiss();
      }}
    >
      <View style={styles.container}>
        {/* Header */}
        <Text style={styles.header}>Todo App</Text>

        {/* Form */}
        <View>
          <TextInput
            style={styles.todoInput}
            placeholder="Enter todo..."
            value={todoInput}
            onChangeText={setTodoInput}
          />

          <TouchableOpacity style={styles.addButton} onPress={handleSubmitTodo}>
            <Text style={styles.addButtonText}>
              {editingTodo ? "Update Todo" : "Add Todo"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Todo List */}
        <View>
          <Text style={styles.todoListHeader}>Todo List:</Text>

          {/* Header row */}
          <View style={styles.todoItem}>
            <Text style={[styles.todoItemId, styles.bold]}>Num.</Text>
            <Text style={[styles.todoItemName, styles.bold]}>Name</Text>
            <Text style={[styles.todoItemAction, styles.bold]}>Action</Text>
          </View>

          <FlatList
            data={todos}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item, index }) => (
              <View style={styles.todoItem}>
                <Text style={styles.todoItemId}>{index + 1}</Text>
                <Text style={styles.todoItemName}>{item.name}</Text>

                <View style={styles.actions}>
                  <TouchableOpacity onPress={() => handleEditTodo(item)}>
                    <Text style={{ color: "blue" }}>Edit</Text>
                  </TouchableOpacity>

                  <TouchableOpacity onPress={() => handleDeleteTodo(item.id)}>
                    <Text style={{ color: "red" }}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  header: {
    backgroundColor: "#6200EE",
    paddingVertical: 10,
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  todoInput: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  addButton: {
    backgroundColor: "#6200EE",
    paddingVertical: 10,
    borderRadius: 5,
    marginBottom: 20,
    alignItems: "center",
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  todoListHeader: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  todoItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  todoItemId: {
    width: 50,
  },
  todoItemName: {
    width: 200,
  },
  todoItemAction: {
    width: 100,
    textAlign: "center",
  },
  actions: {
    width: 100,
    flexDirection: "row",
    justifyContent: "space-around",
  },
  bold: {
    fontWeight: "bold",
  },
});
