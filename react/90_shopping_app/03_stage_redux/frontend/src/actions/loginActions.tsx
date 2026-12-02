import * as actionConstants from '../types/actionConstant';
import User from '../models/User';
import type {ThunkDispatch} from 'redux-thunk';
import type {AppState, Action} from '../types/states';
// import {getList} from './shoppingActions';

interface Token{
    token:string;
}

//ASYNC THUNKS

//ACTION CREATORS

export const loading = () => {
    return {
        type:actionConstants.LOADING
    }
}   

export const stopLoading = () => {
    return {
        type:actionConstants.STOP_LOADING
    }
}

const registerSuccess = () => {
    return {
        type:actionConstants.REGISTER_SUCCESS
    }
}   

const registerFail = (error:string) => {    
    return {
        type:actionConstants.REGISTER_FAIL,
        payload: error
    }
}       

const loginSuccess = (token:string) => {
    return {
        type:actionConstants.LOGIN_SUCCESS,
        payload: token
    }
}

const loginFail = (error:string) => {
    return {
        type:actionConstants.LOGIN_FAIL,
        payload: error
    }
}

const logoutSuccess = () => {
    return {
        type:actionConstants.LOGOUT_SUCCESS
    }
}

export const logoutFail = (error:string) => {
    return {
        type:actionConstants.LOGOUT_FAIL,
        payload: error
    }
}
const setUser = (user:User) => {
    return {
        type:actionConstants.SET_USER,
        payload: user
    }
}   

