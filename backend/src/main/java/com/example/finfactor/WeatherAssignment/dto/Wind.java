package com.example.finfactor.WeatherAssignment.dto;

import lombok.Data;

import java.io.Serializable;

@Data
public class Wind implements Serializable {
    public double speed;
    public int deg;
    public double gust;
}
