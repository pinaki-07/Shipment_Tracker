package com.example.demo.dto;

import lombok.Data;

@Data
public class LocationRequest {
    private Long shipmentId;
    private Double latitude;
    private Double longitude;
}