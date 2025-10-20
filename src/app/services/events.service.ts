import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { EventData } from '../models/event-data';
import { environment } from '../../environments/dev-environment';

@Injectable({
  providedIn: 'root'
})
export class EventsService {
  apiUrl = environment.apiUrl;

  constructor(private httpClient: HttpClient) { }

  getEvents() {
    return this.httpClient.get<EventData[]>(this.apiUrl + 'WeatherForecast');
  }
}