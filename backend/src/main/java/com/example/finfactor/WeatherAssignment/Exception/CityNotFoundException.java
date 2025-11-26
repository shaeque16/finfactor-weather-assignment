package com.example.finfactor.WeatherAssignment.Exception;


public class CityNotFoundException extends RuntimeException{

    public CityNotFoundException(String message){
        super(message);
    }
}
