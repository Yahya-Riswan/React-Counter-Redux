import { createStore } from "redux";

// Initial state
const initialState = {
    value: 0
};

// Reducer function
function counterReducer(prevState = initialState, action) {
    switch (action.type) {
        case "Increment":
            return {
                ...prevState,
                value: prevState.value + 1
            };
        case "Decrement":
            return {
                ...prevState,
                value: prevState.value - 1
            };
        default:
            return prevState;
    }
}

// Create store
const store = createStore(counterReducer);

export default store