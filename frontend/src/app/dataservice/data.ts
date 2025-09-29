import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface SensorData {
  timestamp: string;
  humidity: number;
  temperature: number;
}

@Injectable({
  providedIn: 'root'
})
export class Data {
  readonly http = inject(HttpClient);

  getData(): Observable<SensorData[]> {
    // Connect to the Spring Boot backend endpoint
    return this.http.get<SensorData[]>('http://localhost:8080/GetHumidityTemperature');
  }
}
