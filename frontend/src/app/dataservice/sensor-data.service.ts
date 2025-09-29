import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface SensorData {
  timestamp: string;
  humidity: number;
  temperature: number;
}

@Injectable({
  providedIn: 'root',
})
export class SensorDataService {
  private apiUrl = 'http://localhost:8080/GetHumidityTemperature';

  constructor(private http: HttpClient) {}

  getSensorData(): Observable<SensorData[]> {
    return this.http.get<SensorData[]>(this.apiUrl);
  }
}
