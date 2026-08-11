import React from "react"
import { ArrowLeftOutlined } from "@ant-design/icons"
import { Breadcrumb, Button } from "antd"
import { useNavigate } from "react-router-dom"

export default function PageHeader({ title, subtitle, back = false, extra }) {
    const navigate = useNavigate()
    return (
        <div className="page-header">
            <div>
                {back && (
                    <Button
                        type="text"
                        icon={<ArrowLeftOutlined />}
                        onClick={() => navigate('/dishes')}
                        className="back-button"
                    >
                        Back
                    </Button>
                )}
                <Breadcrumb items={[{ title: 'Home' }, { title }]} />
                <h1>{title}</h1>
                {subtitle && <p>{subtitle}</p>}
            </div>
            {extra}
        </div>
    )
}