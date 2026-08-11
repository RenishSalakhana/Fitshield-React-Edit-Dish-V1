import { Button, Form, Input, InputNumber, Select, Space } from "antd"
import { INGREDIENT_NAME_PATTERN, VALIDATION_MESSAGES } from "../constants/validationRules";
import { INGREDIENT_UNITS } from "../data/unit";

export default function IngredientForm({
    initialValues,
    onSubmit,
    onCancel,
    submitText = 'Add Ingredient'
}) {
    const [form] = Form.useForm();
    const isEdit = Boolean(initialValues?.id)

    //handle final form submit | 11-08-2026 Renish Salakhana
    const handleFinish = (values) => {
        //keep the existing id while editing.
        onSubmit({ ...initialValues, ...values })
    }

    return (
        <Form
            form={form}
            layout="vertical"
            initialValues={{ unit: 'g', ...initialValues }}
            onFinish={handleFinish}
        >
            <div className="form-grid">
                {/* Ingredient Name  | This field is required */}
                <Form.Item
                    label="Ingredient name"
                    name="name"
                    rules={[
                        { required: true, message: VALIDATION_MESSAGES.NAME_REQUIRED },
                        {
                            pattern: INGREDIENT_NAME_PATTERN,
                            message: VALIDATION_MESSAGES.NAME_INVALID,
                        },
                    ]}
                >
                    <Input placeholder="e.g. Paneer" autoFocus={!isEdit} />
                </Form.Item>

                {/* Ingredient Quantity | This field is required */}
                <Form.Item
                    label="Quantity"
                    name="quantity"
                    rules={[
                        { required: true, message: VALIDATION_MESSAGES.QUANTITY_REQUIRED },
                        {
                            validator: (_, value) => {
                                if (Number.isFinite(Number(value)) && Number(value) > 0) {
                                    return Promise.resolve();
                                }
                                return Promise.reject(new Error(VALIDATION_MESSAGES.QUANTITY_INVALID));
                            },
                        },
                    ]}
                >
                    <InputNumber min={0} precision={3} placeholder="e.g. 150" style={{ width: '100%' }} />
                </Form.Item>

                {/* Ingredient Selector | This field is required */}
                <Form.Item label="Unit" name="unit" rules={[{ required: true, message: 'Select a unit' }]}>
                    <Select options={INGREDIENT_UNITS} />
                </Form.Item>

                {/* Ingredient Brand | This field is optional */}
                <Form.Item label="Brand" name="brand">
                    <Input placeholder="Optional brand" />
                </Form.Item>
            </div>

            <Space>
                <Button type="primary" htmlType="submit">
                    {submitText}
                </Button>
                <Button onClick={onCancel}>Cancel</Button>
            </Space>
        </Form>
    )
}