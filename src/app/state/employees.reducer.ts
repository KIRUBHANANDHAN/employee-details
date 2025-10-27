
import { createReducer,on } from "@ngrx/store";
import  {EmployeeRecords} from "./employees-records";
import * as Actions from "./employees-records.actions";

// export const initState:ReadonlyArray<EmployeeRecords> = [{
//     id:1, 
//     name:"Kirubhanandhan", 
//     age:24, 
//     designation:"Software Engineer", 
//     salary:300000,
//     location:"Chennai",
//     experience:5
// }];

export const initState:{employeeRecords: ReadonlyArray<EmployeeRecords>} = {
    employeeRecords: [{
        id:1, 
        name:"Kirubhanandhan", 
        age:24, 
        designation:"Software Engineer", 
        salary:300000,
        location:"Chennai",
        experience:5
    }]
};


export const employeesReducer = createReducer(
    initState,
    on(Actions.callEmployeeRecordsApiSuccess, (state:any, {payload}:any) => {
        return {
            ...state,
            employeeRecords: payload
        }
    })  
);  
