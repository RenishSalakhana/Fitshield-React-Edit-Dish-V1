import React, { useEffect, useState } from 'react';
import { Button, Card, Modal, notification, Tag } from 'antd';
import { PlusOutlined, SaveOutlined } from '@ant-design/icons';
import { useParams } from 'react-router-dom';
import { MOCK_DISHES } from '../data/mockDishData';
import { CONFIRMATION_MESSAGES, NOTIFICATION_MESSAGES } from '../constants/messages';
import { handleIngredientAction, isFormValid, setFormData, submitFormData, validateFormData, validateSingleIngredient } from '../controllers/dishController';
import IngredientTable from '../components/IngredientTable';
import PageHeader from '../components/PageHeader';
import IngredientForm from '../components/IngredientForm';
import { saveDish } from '../services/dishService';


export default function EditDishView() {
  const { dishId } = useParams();
  const [api, contextHolder] = notification.useNotification();
  const [dish] = useState(() => MOCK_DISHES.find((item) => item._id === dishId) ?? MOCK_DISHES[0]);
  const [ingredients, setIngredients] = useState([]);
  const [errors, setErrors] = useState({});
  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deleteItem, setDeleteItem] = useState(null);
  const [saveOpen, setSaveOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setIngredients(setFormData(dish));
  }, [dish]);

  const notify = (message) => {
    api.success({
      message,
      placement: 'topRight',
      duration: 2.2,
    });
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditingItem(null);
  };

  const handleEdit = (id, field, value) => {
    setIngredients((current) =>
      handleIngredientAction(current, {
        mode: 'edit',
        id,
        field,
        value,
      })
    );

    const currentItem = ingredients.find((item) => item.id === id);
    if (!currentItem) return;

    const updatedItem = { ...currentItem, [field]: value };
    setErrors((current) => ({
      ...current,
      [id]: validateSingleIngredient(updatedItem),
    }));
  };

  const openAddForm = () => {
    setEditingItem(null);
    setFormOpen(true);
  };

  const openEditForm = (item) => {
    setEditingItem({ ...item });
    setFormOpen(true);
  };

  const handleFormSubmit = (item) => {
    const exists = ingredients.some((ingredient) => ingredient.id === item.id);
    const mode = exists ? 'edit' : 'add';

    setIngredients((current) =>
      handleIngredientAction(current, {
        mode,
        item,
      })
    );

    setErrors((current) => ({
      ...current,
      [item.id]: validateSingleIngredient(item),
    }));

    closeForm();
    notify(exists ? NOTIFICATION_MESSAGES.INGREDIENT_UPDATED : NOTIFICATION_MESSAGES.INGREDIENT_ADDED);
  };

  const askDelete = (item) => {
    // Open our own confirmation modal before deleting.
    setDeleteItem(item);
  };

  const cancelDelete = () => {
    setDeleteItem(null);
  };

  const confirmDelete = () => {
    if (!deleteItem) return;

    setIngredients((current) =>
      handleIngredientAction(current, {
        mode: 'delete',
        id: deleteItem.id,
      })
    );

    setErrors((current) => {
      const nextErrors = { ...current };
      delete nextErrors[deleteItem.id];
      return nextErrors;
    });

    setDeleteItem(null);
    notify(NOTIFICATION_MESSAGES.INGREDIENT_DELETED);
  };

  const handleSave = () => {
    // Validate every row before opening save confirmation.
    const nextErrors = validateFormData(ingredients);
    setErrors(nextErrors);

    if (!isFormValid(nextErrors)) return;
    setSaveOpen(true);
  };

  const confirmSave = async () => {
    setSaving(true);

    const payload = submitFormData({
      dishId: dishId || dish._id,
      ingredients,
    });

    console.log("========================== Requested Payload =============================", payload); // as per the assessment 11-08-2026 | Renish Salakhana

    
    setSaving(false);
    setSaveOpen(false);
    notify(NOTIFICATION_MESSAGES.DISH_SAVED);
  };

  return (
    <>
      {contextHolder}

      <PageHeader
        back
        title="Edit Dish"
        subtitle="Review and update the ingredients used in this dish."
        extra={
          <Button
            type="primary"
            size="large"
            icon={<SaveOutlined />}
            onClick={handleSave}
          >
            Save changes
          </Button>
        }
      />

      <Card className="dish-summary">
        <div>
          <div className="summary-title">
            {dish.dish_name}{' '}
            <Tag color="green">{dish.is_verified ? 'Verified' : 'Unverified'}</Tag>
          </div>
          <div className="summary-meta">
            {dish.food_category} · Full portion · ₹{dish.dish_variants.normal.full.price}
          </div>
        </div>
        <div className="summary-count">
          <strong>{ingredients.length}</strong>
          <span>ingredients</span>
        </div>
      </Card>

      <Card
        className="ingredients-card"
        title={
          <div>
            <div className="card-title">Ingredients</div>
            <div className="card-caption">
              Edit values directly or use the form for a focused update.
            </div>
          </div>
        }
        extra={
          <Button icon={<PlusOutlined />} onClick={openAddForm}>
            Add ingredient
          </Button>
        }
      >
        <IngredientTable
          ingredients={ingredients}
          errors={errors}
          onEdit={handleEdit}
          onDelete={askDelete}
          onEditForm={openEditForm}
        />
      </Card>

      <Modal
        title={editingItem ? 'Edit ingredient' : 'Add ingredient'}
        open={formOpen}
        footer={null}
        onCancel={closeForm}
        destroyOnHidden
      >
        <IngredientForm
          key={editingItem?.id ?? 'new'}
          initialValues={editingItem}
          onSubmit={handleFormSubmit}
          onCancel={closeForm}
          submitText={editingItem ? 'Update ingredient' : 'Add ingredient'}
        />
      </Modal>

      <Modal
        title="Delete ingredient"
        open={Boolean(deleteItem)}
        onOk={confirmDelete}
        onCancel={cancelDelete}
        okText="Yes, delete"
        cancelText="Cancel"
        okButtonProps={{ danger: true }}
      >
        {CONFIRMATION_MESSAGES.DELETE_INGREDIENT}
      </Modal>

      <Modal
        title="Confirm save"
        open={saveOpen}
        onCancel={() => setSaveOpen(false)}
        onOk={confirmSave}
        okText="Yes, save changes"
        cancelText="Cancel"
        confirmLoading={saving}
      >
        {CONFIRMATION_MESSAGES.SAVE_DISH}
      </Modal>
    </>
  );
}
