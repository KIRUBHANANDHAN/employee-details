import { createAction ,props } from "@ngrx/store";

import { EmployeeRecords } from "./employees-records";

export const actionList = {
    callEmployeeRecordsApi: "[Employee Table Component] call Employee Records API",
    callEmployeeRecordsApiSuccess: "[Employee Table Component] call Employee Records API Success",
} 

export const callEmployeeRecordsApi = createAction(
    actionList.callEmployeeRecordsApi
);

export const callEmployeeRecordsApiSuccess = createAction(
    actionList.callEmployeeRecordsApiSuccess,
    props<{payload:EmployeeRecords[]}>());