package com.example.finfactor.WeatherAssignment.dto;

import lombok.Data;

import java.io.Serializable;
import java.util.ArrayList;

@Data
public class WeatherResponseDto implements Serializable {
    public Coord coord;
    public ArrayList<Weather> weather;
    public String base;
    public Main main;
    public int visibility;
    public Wind wind;
    public Clouds clouds;
    public int dt;
    public Sys sys;
    public int timezone;
    public int id;
    public String name;
    public int cod;
}
