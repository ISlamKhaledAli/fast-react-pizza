import { useState } from "react";
import { Form, redirect, useActionData, useNavigation } from "react-router-dom";
import { createOrder } from "../../services/apiRestaurant";
import Button from "../../ui/Button";
import { useDispatch, useSelector } from "react-redux";
import EmptyCart from "../cart/EmptyCart";
import LinkButton from "../../ui/LinkButton";
import { formatCurrency } from "../../utils/helpers";
import store from "../../Store";
import { clearCart } from "../cart/cartSlice";
import { fetchAddress } from "../user/userSlice";

// https://uibakery.io/regex-library/phone-number
const isValidPhone = (str) =>
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
    str
  );

function CreateOrder() {
  const [withPriority, setWithPriority] = useState(false);
  const isLoadingAddress = useSelector(state=>state.user.status) === "loading";
  const dispatch = useDispatch();
  const addressError = useSelector((state) => state.user.error);
  const address = useSelector((state) => state.user.address);
  const position = useSelector((state) => state.user.position);
  const addressStatus = useSelector((state) => state.user.status);
  const cart = useSelector((state) => state.cart.cart);

  const totalPrice = cart.reduce((total, item) => total + item.totalPrice, 0);
  const priorityPrice = withPriority ? totalPrice * 0.2 : 0;
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  const formErrors = useActionData();
  const username = useSelector(state=>state.user.username)

  if(cart.length === 0) return <>
  <LinkButton to="/menu" >&larr; Back to menu</LinkButton>
  <EmptyCart />
</>
  return (
    <div className="px-4 py-6">
      <h2 className="text-xl font-semibold mb-8">Ready to order? Let's go!</h2>


      {/* <Form method="POST" action="order/new">    sam    */}
      <Form method="POST">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="sm:basis-40">First Name</label>
          <input className="input grow" type="text" name="customer" required defaultValue={username} />
        </div>

        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="sm:basis-40">Phone number</label>
          <div className="grow">
            <input className="input w-full" type="tel" name="phone" required />
          {formErrors?.phone && (
            <p className="text-xs mt-2 text-red-700 bg-red-100 p-2 rounded-md">{formErrors.phone}</p>
          )}
          </div>
        </div>

        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center relative">
          <label className="sm:basis-40">Address</label>
          <div className="grow">
            <input className="input w-full"  disabled={isLoadingAddress}
            defaultValue={address}
           type="text" name="address" required />
           {addressStatus === "error" && (
            <p className="text-xs mt-2 text-red-700 bg-red-100 p-2 rounded-md">{addressError}</p>
          )}
          </div>{
            !position.latitude && !position.longitude && (
          <span className="absolute right-[3px] top-[3px] md:right-[5px] md:top-[5px] z-50">
            <Button disabled={isLoadingAddress} type="small"  
            onClick={(e)=>{
              e.preventDefault();
              dispatch(fetchAddress())}}>
              Get position</Button>
          </span>)}
        </div>

        <div className="mb-12 flex items-center gap-5">
          <input
          className="h-6 w-6 accent-yellow-400 
          focus:outline-none focus:ring focus:ring-yellow-400 focus:ring-offset-2"
            type="checkbox"
            name="priority"
            id="priority"
            value={withPriority}
            onChange={(e) => setWithPriority(e.target.checked)}
          />
          <label htmlFor="priority" className="font-medium">Want to yo give your order priority?</label>
        </div>

        <div>
          <input type="hidden" name="cart" value={JSON.stringify(cart)} />
          <input type="hidden" name="position" value={position.latitude && position.longitude ? `${position.latitude},${position.longitude}` : ""} />
          <Button disabled={isSubmitting || isLoadingAddress} type="primary">
            {isSubmitting ? "placing order..." : `Order now ${formatCurrency(totalPrice + priorityPrice)}`} 
          </Button>
        </div>
      </Form>
    </div>
  );
}

export async function action({ request }) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);
  const order = {
    ...data,
    cart: JSON.parse(data.cart),
    priority: data.priority === "true",

  };
  console.log(order);

  const errors = {};
  if (!isValidPhone(order.phone)) errors.phone = "invalid phone number";

  if (Object.keys(errors).length > 0) return errors;

  const newOrder = await createOrder(order);

  store.dispatch(clearCart());

  return redirect(`/order/${newOrder.id}`);
}

export default CreateOrder;
