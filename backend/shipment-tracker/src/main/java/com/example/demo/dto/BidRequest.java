package com.example.demo.dto;

import lombok.Data;

@Data
public class BidRequest {
    private Long shipmentId;
    private Double quotedPrice;
}