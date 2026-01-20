import { Col, Row, Input, Typography, Radio, Select, Tag } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { setFilterPriorityTodo, setFilterSearchTodo, setFilterStatusTodo } from '../../redux/todoSlice';

const { Search } = Input;

export default function Filters() {
  const dispatch = useDispatch();
  const search = useSelector(state => state.todo.filters.search);
  const status = useSelector(state => state.todo.filters.status);
  const priority = useSelector(state => state.todo.filters.priority);

  const handleSearchChange = (e) => {
    dispatch(setFilterSearchTodo(e.target.value))
  }

  const handleStatusChange = (e) => {
    dispatch(setFilterStatusTodo(e.target.value))
  }

  const handlePriorityChange = (e) => {
    dispatch(setFilterPriorityTodo(e)) 
  }

  return (
    <Row justify='center'>
      <Col span={24}>
        <Typography.Paragraph
          style={{ fontWeight: 'bold', marginBottom: 3, marginTop: 10 }}
        >
          Search
        </Typography.Paragraph>
        <Search placeholder='input search text' onChange={handleSearchChange} value={search}/>
      </Col>
      <Col sm={24}>
        <Typography.Paragraph
          style={{ fontWeight: 'bold', marginBottom: 3, marginTop: 10 }}
        >
          Filter By Status
        </Typography.Paragraph>
        <Radio.Group onChange={handleStatusChange} value={status}>
          <Radio value='All'>All</Radio>
          <Radio value='Completed'>Completed</Radio>
          <Radio value='Todo'>To do</Radio>
        </Radio.Group>
      </Col>
      <Col sm={24}>
        <Typography.Paragraph
          style={{ fontWeight: 'bold', marginBottom: 3, marginTop: 10 }}
        >
          Filter By Priority
        </Typography.Paragraph>
        <Select
          mode='multiple'
          allowClear
          placeholder='Please select'
          style={{ width: '100%' }}
          onChange={handlePriorityChange}
        >
          <Select.Option value='High' label='High'>
            <Tag color='red'>High</Tag>
          </Select.Option>
          <Select.Option value='Medium' label='Medium'>
            <Tag color='blue'>Medium</Tag>
          </Select.Option>
          <Select.Option value='Low' label='Low'>
            <Tag color='gray'>Low</Tag>
          </Select.Option>
        </Select>
      </Col>
    </Row>
  );
}
