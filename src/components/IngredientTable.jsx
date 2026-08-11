import React from 'react';
import { Button, Empty, Input, InputNumber, Select, Space, Table, Tooltip } from 'antd';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { INGREDIENT_UNITS } from '../data/unit';

export default function IngredientTable({ ingredients, errors, onEdit, onDelete, onEditForm }) {
  const columns = [
    {
      title: '#',
      width: 55,
      render: (_, __, index) => (
        <span className="row-number">{String(index + 1).padStart(2, '0')}</span>
      ),
    },
    {
      title: 'Ingredient',
      dataIndex: 'name',
      render: (_, item) => (
        <div>
          <Input
            status={errors[item.id]?.name ? 'error' : ''}
            value={item.name}
            onChange={(event) => onEdit(item.id, 'name', event.target.value)}
            placeholder="Ingredient name"
          />
          {errors[item.id]?.name && <div className="field-error">{errors[item.id].name}</div>}
        </div>
      ),
    },
    {
      title: 'Quantity',
      dataIndex: 'quantity',
      width: 160,
      render: (_, item) => (
        <div>
          <InputNumber
            status={errors[item.id]?.quantity ? 'error' : ''}
            value={item.quantity}
            min={0}
            onChange={(value) => onEdit(item.id, 'quantity', value ?? '')}
            style={{ width: '100%' }}
          />
          {errors[item.id]?.quantity && (
            <div className="field-error">{errors[item.id].quantity}</div>
          )}
        </div>
      ),
    },
    {
      title: 'Unit',
      dataIndex: 'unit',
      width: 170,
      render: (_, item) => (
        <Select
          value={item.unit}
          options={INGREDIENT_UNITS}
          onChange={(value) => onEdit(item.id, 'unit', value)}
          style={{ width: '100%' }}
        />
      ),
    },
    {
      title: 'Brand',
      dataIndex: 'brand',
      render: (_, item) => (
        <Input
          value={item.brand}
          onChange={(event) => onEdit(item.id, 'brand', event.target.value)}
          placeholder="Optional"
        />
      ),
    },
    {
      title: 'Actions',
      width: 110,
      render: (_, item) => (
        <Space>
          <Tooltip title="Edit in form">
            <Button
              aria-label={`Edit ${item.name}`}
              icon={<EditOutlined />}
              onClick={() => onEditForm(item)}
            />
          </Tooltip>
          <Tooltip title="Delete">
            <Button
              danger
              aria-label={`Delete ${item.name}`}
              icon={<DeleteOutlined />}
              onClick={() => onDelete(item)}
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={ingredients}
      pagination={false}
      locale={{
        emptyText: <Empty description="No ingredients yet. Add the first ingredient to this dish." />,
      }}
    />
  );
}
