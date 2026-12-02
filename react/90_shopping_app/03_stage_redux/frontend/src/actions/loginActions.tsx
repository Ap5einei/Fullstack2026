import * as actionConstants from '../types/actionConstant';
import User from '../models/User';
import type {ThunkDispatch} from 'redux-thunk';
import type {AppState, Action} from '../types/states';
import { act } from 'react-dom/test-utils';
// import {getList} from './shoppingActions';

interface Token{
    token:string;
}

//ASYNC THUNKS
export const register = (user:User) => {
    return (dispatch:ThunkDispatch<AppState,any,Action>) => {
    const request = new Request("/register",{ 
        method:'POST',
        headers:{
            'Content-Type':'application/json',
        },
        body:JSON.stringify(user)       
    })
    handleLogin(request,"register",dispatch);
    
} 
export const login = (user:User) => {
    return (dispatch:ThunkDispatch<AppState,any,Action>) => {
        const request = new Request("/login",{ 
            method:'POST',
            headers:{
                'Content-Type':'application/json',
            },
            body:JSON.stringify(user)       
        })
        handleLogin(request,"login",dispatch);
    }
}

export const logout = (token:string) => {
    return (dispatch:ThunkDispatch<AppState,any,Action>) => {
        const request = new Request("/logout",{ 
            method:'POST',
            headers:{
                'Content-Type':'application/json',
                'Authorization': `Bearer ${token}`
            }
        })
        handleLogin(request,"logout",dispatch);
    }
}

const handleLogin = async (request:Request,act:string,dispatch:
    ThunkDispatch<AppState,any,Action>) => { 
        dispatch(loading());
        const response = await fetch(request);
        dispatch(stopLoading());
        if(!response){
            dispatch(logoutFail("No response from server. Loging you out"));
            return;     
        }
        if(response.ok){
            switch(act){
                case "register":
                    dispatch(registerSuccess());
                    return;
            }
            case "login":{
                const temp = await response.json() as Token;
                dispatch(loginFail("Fail"));
                return;
            }
            const data = await response.json() as Token;
            dispatch(loginSuccess(data.token));
            return; 
        }
        case "logout":{
            dispatch(logoutSuccess());
            return;
        }
        default:{
            return;
        }
    } 
}else{
    const errorMessage = "Server not responded" + response.status + " " + response.statusText;
    switch(act){
        case "register":{
            if(response.status === 409){
                dispatch(registerFail("User already exists"));
                return;
            }
            dispatch(registerFail("Register failed" + errorMessage));
            return;
        }
          case "login":{
           
                dispatch(loginFail("User already exists"));
                return;
            }
              case "logout":{
                dispatch(logoutFail("User already exists"));
                return;
            }
            default:{return;

            }
        }   
}  
        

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
}
