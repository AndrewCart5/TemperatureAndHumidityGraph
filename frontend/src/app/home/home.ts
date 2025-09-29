import { Component, OnInit, ViewChild, ElementRef, AfterViewInit, ChangeDetectorRef } from '@angular/core';
import { SensorDataService, SensorData } from '../dataservice/sensor-data.service';
import Chart from 'chart.js/auto';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  imports: [CommonModule],
})
export class Home implements OnInit, AfterViewInit {
  sensorData: SensorData[] = [];
  loading = true;
  error = '';

  @ViewChild('humidityChart', { static: false }) humidityChartRef!: ElementRef;
  @ViewChild('temperatureChart', { static: false }) temperatureChartRef!: ElementRef;
  humidityChart: Chart | undefined;
  temperatureChart: Chart | undefined;

  constructor(private sensorDataService: SensorDataService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.sensorDataService.getSensorData().subscribe({
      next: (data: SensorData[]) => {
        console.log('Data loaded:', data.length);
        this.sensorData = data;
        this.loading = false;
        this.cdr.detectChanges();
        setTimeout(() => this.renderCharts(), 500);
      },
      error: (_err: any) => {
        this.error = 'Failed to load data';
        this.loading = false;
      }
    });
  }

  ngAfterViewInit() {
    // Keep as backup, but main call is in ngOnInit after data loads
  }

  renderCharts() {
    console.log('renderCharts called with data length:', this.sensorData.length);
    if (!this.sensorData.length) return;

    const MAX_POINTS = 50; // Maximum number of points to display on the graph
    let dataToUse = this.sensorData;

    // Downsample if there are more points than MAX_POINTS
    if (this.sensorData.length > MAX_POINTS) {
      const step = Math.floor(this.sensorData.length / MAX_POINTS);
      dataToUse = [];
      for (let i = 0; i < this.sensorData.length; i += step) {
        dataToUse.push(this.sensorData[i]);
      }
      // Ensure the last point is included if not already
      if (dataToUse[dataToUse.length - 1] !== this.sensorData[this.sensorData.length - 1]) {
        dataToUse.push(this.sensorData[this.sensorData.length - 1]);
      }
    }

    // Format timestamps for better readability (shortens to "YYYY-MM-DD HH:mm:ss")
    const labels = dataToUse.map(d => new Date(d.timestamp).toISOString().slice(0, 19).replace('T', ' '));

    const humidity = dataToUse.map(d => d.humidity);
    const temperature = dataToUse.map(d => d.temperature);

    if (this.humidityChart) this.humidityChart.destroy();
    if (this.temperatureChart) this.temperatureChart.destroy();

    const humidityCtx = this.humidityChartRef?.nativeElement?.getContext('2d');
    const temperatureCtx = this.temperatureChartRef?.nativeElement?.getContext('2d');

    console.log('humidityCtx:', humidityCtx);
    console.log('temperatureCtx:', temperatureCtx);

    if (humidityCtx) {
      this.humidityChart = new Chart(humidityCtx, {
        type: 'line',
        data: {
          labels,
          datasets: [{
            label: 'Humidity',
            data: humidity,
            borderColor: 'blue',
            fill: false
          }]
        },
        options: {
          responsive: true,
          plugins: { legend: { display: true } },
          scales: {
            x: {
              title: { display: true, text: 'Timestamp' },
              ticks: {
                callback: (value, index, ticks) => {
                  // Show only the first and last labels
                  if (index === 0 || index === ticks.length - 1) {
                    return labels[index];
                  }
                  return '';
                }
              }
            },
            y: { title: { display: true, text: 'Humidity' } }
          }
        }
      });
    }
    if (temperatureCtx) {
      this.temperatureChart = new Chart(temperatureCtx, {
        type: 'line',
        data: {
          labels,
          datasets: [{
            label: 'Temperature',
            data: temperature,
            borderColor: 'red',
            fill: false
          }]
        },
        options: {
          responsive: true,
          plugins: { legend: { display: true } },
          scales: {
            x: {
              title: { display: true, text: 'Timestamp' },
              ticks: {
                callback: (value, index, ticks) => {
                  // Show only the first and last labels
                  if (index === 0 || index === ticks.length - 1) {
                    return labels[index];
                  }
                  return '';
                }
              }
            },
            y: { title: { display: true, text: 'Temperature' } }
          }
        }
      });
    }
  }
}
