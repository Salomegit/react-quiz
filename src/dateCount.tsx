import { useReducer, useState } from "react";
import { useSelector } from "react-redux";
import store from "./redux";




function DateCounter() {
const customer = useSelector((store) => store.customer.fullName  );
  
  return (
    <div className="counter">
      {customer}
    </div>  
  );
}
export default DateCounter;