import * as actionConstants from'../types/actionConstant';
import type {Reducer} from 'redux';
import type {ShoppingState, Action} from "../types/states";
import ShoppingItem from "../models/ShoppingItem";

const getInitialState = ():ShoppingState => {
    const temp = sessionStorage.getItem('shoppingState');
    if(temp){
        const state:ShoppingState = JSON.parse(temp) as ShoppingState;
        return state;
    }else{
        return {
            list:[],
            error:''
        }
    }   

}

const initialState = getInitialState();

const saveToStorage = (state:ShoppingState) => {
    sessionStorage.setItem('shoppingState', JSON.stringify(state));
}   

const shoppingReducer:Reducer<ShoppingState,Action> = (state = initialState, action):ShoppingState => {
    switch(action.type){
        case actionConstants.LOADING:{
            return {
                ...state,
                error:''
            }
        }
        case actionConstants.FETCH_LIST_SUCCESS:{
            let tempList:ShoppingItem[] = [];   
            if(action.payload){
                tempList = action.payload as ShoppingItem[];
            }
            const tempState:ShoppingState = {
                ...state,
                list:tempList,  
             }
            saveToStorage(tempState);
            return tempState;
        }
    }
    return state;
};
    export default shoppingReducer;