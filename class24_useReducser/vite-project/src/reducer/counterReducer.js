
// contains the reducer function and upates the state.. handle all the actions


//initial state
export const initialState = {
    count: 0
}

// reducer function 
export function counterReducer(state, action){

    switch(action.type) {
        case "INCREMENT":
            return {
                ...state, //prev state
                count: state.count + 1 //increase the count value
            }

         case "DECREMENT":
            return {
                ...state, //prev state
                count: state.count - 1 //Decrese the count value
            }

         case "RESET":
            return {
                ...state, //prev state
                count: 0 //reset the count value
            }
        default: 
            return state;
    }

}
