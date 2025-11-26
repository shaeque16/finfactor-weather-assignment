package com.example.finfactor.WeatherAssignment.dto;

import lombok.Data;

import java.io.Serializable;

@Data
public class Weather implements Serializable {
    public int id;
    public String main;
    public String description;
    public String icon;
}
