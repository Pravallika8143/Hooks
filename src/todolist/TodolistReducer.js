 export const initialState={
    todos:["Pravallika","Umasri","Rajasri","Ramya","Radhika"]
}
 export function reducer(state,action){
    if(action.type === "ADD_TODO"){
        return {...state,todos:[...state.todos,action.payload]}
    }
    return state;
}
