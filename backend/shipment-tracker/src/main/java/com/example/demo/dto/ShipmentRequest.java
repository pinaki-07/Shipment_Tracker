package com.example.demo.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class ShipmentRequest {
    @NotBlank
    private String origin;
    @NotBlank
    private String destination;
    private Double cargoWeight;
    private String cargoType;
    private Double budget;
}