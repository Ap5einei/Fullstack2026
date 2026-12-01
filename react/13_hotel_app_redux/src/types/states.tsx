import Hotel from '../models/Hotel';

expot interface AppState {
    list:Hotel[];
    id:number;
}

export interface Action{
    type:string;
}