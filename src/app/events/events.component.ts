import { Component, OnInit } from '@angular/core';
import { EventsService } from '../services/events.service';
import { EventData } from '../models/event-data';

@Component({
  selector: 'app-events',
  imports: [],
  templateUrl: './events.component.html',
  styleUrl: './events.component.css'
})
export class EventsComponent implements OnInit {
  events: EventData[] = [];

  constructor(private eventsService: EventsService) { }

  ngOnInit(): void {
    // Get events
    this.initializeEvents();
  }

  private initializeEvents() {
    this.eventsService.getEvents().subscribe({
      next: (data) => {
        this.events = data;
        console.log(this.events);
      },
      error: (err) => {
        console.warn(err);
      }
    });
  }
}
