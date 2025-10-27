import { createSelector } from "@ngrx/store";
import { EmployeeRecords } from "./employees-records";

export interface AppState{
     employees: EmployeeRecords[];
}

export const selectFeature = (state:AppState) => state.employees;

export const selectAll = createSelector(
    selectFeature,
    (state:EmployeeRecords[]) => state
);
