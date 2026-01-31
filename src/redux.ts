import { combineReducers, createStore } from "redux";


const initialState = {
    balance: 0,
    loan: 0,
    loanPurpose: ''
}

const initialStateCustomer = {
    fullName: '',
    nationalID: 0,
    createdAt: ''
}



function accountReducer(state = initialState, action: any){
    switch(action.type){
   case "account/deposit": {
    return{...state,balance:state.balance + action.payload}
   }
    case "account/withdraw": {  
    return{...state,balance:state.balance - action.payload}
   }
   //later
    case "account/requestLoan": {
        if(state.loan > 0){
            return state;
        }
        return{ ...state,loan: action.payload.amount,loanPurpose: action.payload.purpose
            ,balance: state.balance + action.payload.amount
        }
   }

    case "account/payLoan": {   
        return{...state,loan: 0,loanPurpose: "",balance: state.balance - state.loan}
    }

   default:
   return state;
} }

function customerReducer(state = initialStateCustomer, action: any){
   switch(action.type){
    case "customer/createCustomer": {   
        return{...state,
            fullName: action.payload.fullName,
            nationalID: action.payload.nationalID,
            createdAt: action.payload.createdAt
        }
    }
    case "customer/updateCustomerName": {
        return{...state,
            fullName: action.payload
        }
    }
    default:
    return state;
   }


}


const rootReducer = combineReducers(
     {
        account: accountReducer,
        customer: customerReducer
    })


const store = createStore(rootReducer);

store.dispatch({type:"account/deposit",payload:500})

console.log(store.getState());


store.dispatch({type:"account/withdraw",payload:200})

console.log(store.getState());

store.dispatch({type:"account/requestLoan",payload:{
    amount:1000,
    
    purpose:"buy a car"

}})
console.log(store.getState());

store.dispatch({type:"account/payLoan",


})

console.log(store.getState());
store.dispatch({type:"account/withdraw",payload:300})
console.log(store.getState());



function createCustomer(fullName:any, nationalID:any) {
    return {
        type: "customer/createCustomer",
        payload: {
            fullName,
            nationalID,
            createdAt: new Date().toISOString()
        }
    }
    
}

function updateCustomerName(fullName:any) {
    return {
        type: "customer/updateCustomerName",
        payload: fullName
    }
}

store.dispatch(createCustomer("John Doe", 123456789))
console.log(store.getState());

store.dispatch(updateCustomerName("Jane Doe"))
console.log(store.getState());


export default store;