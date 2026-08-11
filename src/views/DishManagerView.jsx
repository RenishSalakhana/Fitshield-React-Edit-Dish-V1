import React from 'react';
import { Card, Tag, Button } from 'antd';
import { EditOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { MOCK_DISHES } from '../data/mockDishData';
import { getDishIngredients } from '../models/dishModel';

export default function DishManagerView() {
  const navigate = useNavigate();

  return (
    <div className="dashboard-page">
      <PageHeader
        title="Dish Manager"
        subtitle="Manage your dishes and keep ingredient information accurate."
      />

      <Card className="dish-manager-card" title="All dishes">
        {MOCK_DISHES.map((dish) => (
          <div className="manager-dish-row" key={dish._id}>
            <div className="dish-icon">PT</div>
            <div className="dish-main">
              <div className="dish-name">
                {dish.dish_name}{' '}
                {dish.is_verified && <Tag color="green">Verified</Tag>}
              </div>
              <div className="dish-meta">
                {dish.food_category} · ₹{dish.price} · {getDishIngredients(dish).length} ingredients
              </div>
            </div>
            <Button
              type="primary"
              icon={<EditOutlined />}
              onClick={() => navigate(`/dishes/${dish._id}/edit`)}
            >
              Edit dish
            </Button>
          </div>
        ))}
      </Card>
    </div>
  );
}
