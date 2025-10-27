import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { EmployeeRecords } from "../state/employees-records";

@Injectable({
    providedIn:'root'
})
export class EmployeesRecordsService{

    constructor(private http:HttpClient){}

    getEmployeesRecords(){
        return this.http.get<Array<EmployeeRecords>>("http://localhost:3000/api/employeeRecords")
    }
} 
