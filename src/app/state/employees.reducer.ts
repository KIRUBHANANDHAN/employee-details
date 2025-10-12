
import { createReducer } from "@ngrx/store";
import  {EmployeeRecords} from "./employees-records";

export const initState:ReadonlyArray<EmployeeRecords> = [{
    id:1, 
    name:"Kirubhanandhan", 
    age:24, 
    designation:"Software Engineer", 
    salary:300000,
    location:"Chennai",
    experience:5
}];

export const employeesReducer = createReducer(
    initState
);  
