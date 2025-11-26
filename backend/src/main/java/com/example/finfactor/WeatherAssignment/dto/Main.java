package com.example.finfactor.WeatherAssignment.dto;

import lombok.Data;

import java.io.Serializable;

@Data
public class Main implements Serializable {
    public double temp;
    public double feels_like;
    public double temp_min;
    public double temp_max;
    public int pressure;
    public int humidity;
    public int sea_level;
    public int grnd_level;
}
