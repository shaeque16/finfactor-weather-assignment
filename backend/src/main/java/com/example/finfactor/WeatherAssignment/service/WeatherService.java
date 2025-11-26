package com.example.finfactor.WeatherAssignment.service;

import com.example.finfactor.WeatherAssignment.dto.WeatherResponseDto;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
public class WeatherService {

    @Value("${openweather.api.key}")
    private String API_KEY;

    private static final String WEATHER_API = "https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}";

    @Autowired
    private RestClient restClient;

    @Cacheable(value = "weather-cache", key = "#city.toLowerCase()")
    public WeatherResponseDto getDetails(String city) {
        return restClient.get()
                .uri(WEATHER_API, city, API_KEY)
                .retrieve()
                .body(WeatherResponseDto.class);
    }
}
