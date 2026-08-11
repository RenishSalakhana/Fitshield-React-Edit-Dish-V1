import { CheckCircleOutlined, EditOutlined, FileTextOutlined } from "@ant-design/icons"
import { Card, Col, Row, Statistic, Tag } from "antd"
import { useNavigate } from "react-router-dom"
import { MOCK_DISHES } from "../data/mockDishData"
import { getDishIngredients } from "../models/dishModel"

export default function HomeView() {
    const navigate = useNavigate()

    const dish = MOCK_DISHES[0]

    return (
        <div className="dashboard-page">
            <div className="welcome"><div><span className="eyebrow">FITSHIELD PARTNER</span><h1>Greeting of the Day , Howdy ? 👋</h1><p>Manage your dishes and keep ingredient information accurate.</p></div></div>
            <Row gutter={[18, 18]} className="stats-row"><Col xs={24} sm={8}><Card><Statistic title="Active dishes" value={1} prefix={<FileTextOutlined />} /></Card></Col><Col xs={24} sm={8}><Card><Statistic title="Verified dishes" value={1} prefix={<CheckCircleOutlined />} /></Card></Col><Col xs={24} sm={8}><Card><Statistic title="Ingredients" value={getDishIngredients(dish).length} prefix={<EditOutlined />} /></Card></Col></Row>
            <Card className="dish-card" title="Your dishes" extra={<Tag color="green">1 dish</Tag>}>
                <div className="dish-list-item"><div className="dish-icon">PT</div><div className="dish-main"><div className="dish-name">{dish.dish_name} {dish.is_verified && <Tag color="green">Verified</Tag>}</div><div className="dish-meta">{dish.food_category} · ₹{dish.price} · {getDishIngredients(dish).length} ingredients</div></div><button className="text-action" onClick={() => navigate(`/dishes/${dish._id}/edit`)}>Edit dish <span>→</span></button></div>
            </Card>
        </div>
    )
}