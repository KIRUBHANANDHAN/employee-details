import { createSelector } from "@ngrx/store";
import { EmployeeRecords } from "./employees-records";

export interface AppState{
     employeeRecords: EmployeeRecords[];
}

export const selectFeature = (state:AppState) => state.employeeRecords;

export const selectAll = createSelector(
    selectFeature,
    (state:EmployeeRecords[]) => state
);
