package com.example.finfactor.WeatherAssignment.controller;

import com.example.finfactor.WeatherAssignment.dto.WeatherResponseDto;
import com.example.finfactor.WeatherAssignment.service.WeatherService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/weather")
public class WeatherController {

    @Autowired
    private WeatherService weatherService;

    @GetMapping()
    @CrossOrigin(origins = "http://localhost:5173")
    public WeatherResponseDto getWeatherByCity(@RequestParam String city) {
        return weatherService.getDetails(city);
    }
}
