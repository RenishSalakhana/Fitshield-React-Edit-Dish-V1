export const getDishIngredients = (dish) => dish?.dish_variants?.normal?.full?.ingredients ?? []

export const getFullVariant = (dish) => dish?.dish_variants?.normal?.full

export const createIngredient = (data = {}) => (
    {
        id: data.id ?? crypto.randomUUID(),
        name: data.name ?? '', quantity: data.quantity ?? '',
        unit: data.unit ?? 'g', brand: data.brand ?? ''
    })

export const buildUpdatePayload = ({ restroId, dishId, ingredients }) => (
    {
        restro_id: restroId,
        dish_id: dishId,
        updated_fields: { full: { ingredients } }
    }
)
