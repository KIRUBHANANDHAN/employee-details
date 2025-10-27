import { Component } from '@angular/core';
import {MatTableModule} from '@angular/material/table';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { EmployeeRecords } from '../app/state/employees-records';
import { AppState, selectAll } from '../app/state/employess-selector';
import * as Actions from '../app/state/employees-records.actions';


@Component({
  selector: 'app-employee-table',
  standalone: true,
  imports: [MatTableModule],
  templateUrl: './employee-table.component.html',
  styleUrl: './employee-table.component.scss'
})
export class EmployeeTableComponent {

  dataSource:any =[];
  dataSource$: Observable<EmployeeRecords[]>;
  displayedColumns: string[] = ['name', 'age', 'designation', 'salary','location','experience'];

  constructor(private store: Store<AppState>) {
   // this.dataSource$ = this.store.select(selectAll);

   this.store.dispatch(Actions.callEmployeeRecordsApi());
    this.dataSource$ = this.store.select(selectAll);
  }

  ngOnInit(): void {
    // this.dataSource$ = this.store.select(selectAll);

    this.dataSource$.subscribe((data:any)=>{
      console.log("employee data in table component",data);
      this.dataSource = data.employeeRecords;
    }); 
  }


}
