package com.example.finfactor.WeatherAssignment.dto;

import lombok.Data;

import java.io.Serializable;

@Data
public class Sys implements Serializable {
    public int type;
    public int id;
    public String country;
    public int sunrise;
    public int sunset;
}
