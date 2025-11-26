package com.example.finfactor.WeatherAssignment.dto;

import lombok.Data;

import java.io.Serializable;

@Data
public class Coord implements Serializable {
    public double lon;
    public double lat;
}
