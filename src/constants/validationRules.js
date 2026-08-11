export const VALIDATION_MESSAGES = {
    NAME_REQUIRED: 'Ingredient name is required',
    NAME_INVALID: 'Name must start with a letter or digit',
    QUANTITY_REQUIRED: 'Quantity is required',
    QUANTITY_INVALID: 'Quantity must be greater than 0',
}
export const INGREDIENT_NAME_PATTERN = /^[A-Za-z0-9]/