import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { EMPTY } from "rxjs";
import { map, mergeMap, catchError, exhaustMap } from "rxjs/operators";
import { actionList } from "./employees-records.actions";
import { EmployeesRecordsService } from "../services/employees-records.service";

@Injectable()
export class EmployeesRecordsEffects {

  loadEmployeeEffects$: any;

  constructor(private actions$: Actions, private employeesrecordsService: EmployeesRecordsService) {


    this.loadEmployeeEffects$ = createEffect(() => this.actions$.pipe(
      ofType(actionList.callEmployeeRecordsApi),
      exhaustMap(() => this.employeesrecordsService.getEmployeesRecords()
        .pipe(
          map(employeeRecords => ({ type: actionList.callEmployeeRecordsApiSuccess, payload: employeeRecords })),
          catchError(() => EMPTY)
        ))
    )
    );


  }
}


