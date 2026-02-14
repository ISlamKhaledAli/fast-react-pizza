import { useDispatch, useSelector } from "react-redux"
import { getCurrentQuantityById, decreaseItemQuantity, increaseItemQuantity, deleteItem } from "./cartSlice"
import Button from "../../ui/Button"
function UpdateItemsQuantity({pizzaId}) {
    const currentQuantity =  useSelector(getCurrentQuantityById(pizzaId))
    const dispatch = useDispatch();
    const handleDecrease = () => {
        if(currentQuantity === 1) {
            dispatch(deleteItem(pizzaId))
        }
        else {
            dispatch(decreaseItemQuantity(pizzaId))
        }
    }
    const handleIncrease = () => {
        dispatch(increaseItemQuantity(pizzaId))
    }
    return (
        <div className="flex items-center gap-2 md:gap-2">
            <Button type="round" onClick={handleDecrease}>-</Button>
            <span className="text-sm font-medium">{currentQuantity}</span>
            <Button type="round" onClick={handleIncrease}>+</Button>
        </div>
    )
}

export default UpdateItemsQuantity