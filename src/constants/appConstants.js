export const ROUTES = Object.freeze({
    HOME: '/',
    DISH_MANAGER: '/dishes',
    EDIT_DISH: '/dishes/:dishId/edit',
})

export const RESTRO_ID = 'mock-restro-001'
export const DEFAULT_DISH_ID = 'dish-001'
export const DEFAULT_UNIT = 'g' //keep gram unit as default | Renish Salakhana 11-08-2026

//creating INGREDIENT default item structure
export const EMPTY_EMPTY_INGREDIENT = Object.freeze({
    name: '',
    quantity: '',
    unit: DEFAULT_UNIT,
    brand : '' 
})