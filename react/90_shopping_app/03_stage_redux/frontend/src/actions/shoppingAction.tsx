import {loading,stopLoading,registerSuccess,registerFail,loginSuccess,loginFail,logoutSuccess,logoutFail} from './loginActions';
import type {ThunkDispatch} from 'redux-thunk';
import type {AppState,Action} from '../types/states';
import ShoppingItem from '../models/ShoppingItem';


// ASYNC THUNKS 

export const getList = (token:string) => {
    return async (dispatch:ThunkDispatch<AppState,any,Action>) => {
        dispatch(loading());
        const request = new Request("/api/shopping",{
        

            "headers": {
                "token":token
            }
        })
        const response = await fetch(request);
        const list = await response.json();

            dispatch({
                type:actionConstants.FETCH_LIST_SUCCESS,
                payload:list
            });
        } catch (error) {
            dispatch(fetchListFail(error.message));
        } finally {
            dispatch(stopLoading());
        }
    }
}       

const handleFetchList = async (request:Request,dispatch:
    ThunkDispatch<AppState,any,Action>) => {


}
// ACTION CREATORS
const fetchListSuccess = (list:ShoppingItem[]) => {
    return {    
        type:actionConstants.FETCH_LIST_SUCCESS,
        payload:list    

    }
}

CONST fetchListFail = (error:string) => {
    return {
        type:actionConstants.FETCH_LIST_FAIL,
        payload:error
    }
}

const fetchItemSuccess = (item:ShoppingItem) => {
    return {
        type:type 
    }
}

const fetchItemFail = (error:string) => {
    return {
        type:type,
        payload:error
    }
}