package com.protolabs.demo;

import java.sql.Timestamp;

public class SensorData {
    private Timestamp timestamp;
    private double humidity;
    private double temperature;


    public SensorData(Timestamp timestamp, double humidity, double temperature) {
        this.timestamp = timestamp;
        this.humidity = humidity;
        this.temperature = temperature;
    }

    public Timestamp getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(Timestamp timestamp) {
        this.timestamp = timestamp;
    }

    public double getHumidity() {
        return humidity;
    }

    public void setHumidity(double humidity) {
        this.humidity = humidity;
    }

    public double getTemperature() {
        return temperature;
    }

    public void setTemperature(double temperature) {
        this.temperature = temperature;
    }


}
