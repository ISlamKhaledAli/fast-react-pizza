import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { formatCurrency } from "../../utils/helpers";
import { getTotalQuantity } from "./cartSlice";
function CartOverview() {
    const cart = useSelector(state=>state.cart.cart)
    const totalQuantity = useSelector(getTotalQuantity);
    if(cart.length === 0) return null;
    return (
    <div className="bg-stone-800 text-stone-200 uppercase px-4 py-4 sm:px-6 text-sm-6 md:text-base flex items-center justify-between">
      <p className="text-stone-300 font-semibold space-x-4 sm:space-x-6">
        <span>{totalQuantity} pizzas</span>
        <span>{formatCurrency(cart.reduce((total, item) => total + item.totalPrice, 0))}</span>
      </p>
      <Link to="/cart">Open cart &rarr;</Link>
    </div>
  );
}

export default CartOverview;
