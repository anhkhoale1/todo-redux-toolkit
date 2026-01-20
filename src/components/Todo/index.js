import { Row, Tag, Checkbox } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTodo } from '../../redux/todoSlice';

const priorityColorMapping = {
  High: 'red',
  Medium: 'blue',
  Low: 'gray',
};

export default function Todo({ id }) {
  const dispatch = useDispatch();

  const todo = useSelector((state) => state.todo.todoList.find((t) => t.id === id));
  if (!todo) return null;

  const toggleCheckbox = () => {
    dispatch(toggleTodo(todo.id));
  };

  return (
    <Row
      justify='space-between'
      style={{
        marginBottom: 3,
        ...(todo.completed ? { opacity: 0.5, textDecoration: 'line-through' } : {}),
      }}
    >
      <Checkbox checked={todo.completed} onChange={toggleCheckbox}>
        {todo.name}
      </Checkbox>
      <Tag color={priorityColorMapping[todo.priority]} style={{ margin: 0 }}>
        {todo.priority}
      </Tag>
    </Row>
  );
}
