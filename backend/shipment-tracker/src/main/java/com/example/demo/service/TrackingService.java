package com.example.demo.service;


import java.time.LocalDateTime;

import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import com.example.demo.Entities.LocationPing;
import com.example.demo.Entities.Shipment;
import com.example.demo.dto.LocationRequest;
import com.example.demo.enums.ShipmentStatus;
import com.example.demo.repository.LocationPingRepository;
import com.example.demo.repository.ShipmentRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class TrackingService {

    private final LocationPingRepository locationPingRepository;
    private final ShipmentRepository shipmentRepository;
    private final SimpMessagingTemplate messagingTemplate;

    public void sendLocation(LocationRequest request) {
        Shipment shipment = shipmentRepository
                .findById(request.getShipmentId())
                .orElseThrow(() -> new RuntimeException("Shipment not found"));

        LocationPing ping = LocationPing.builder()
                .latitude(request.getLatitude())
                .longitude(request.getLongitude())
                .timestamp(LocalDateTime.now())
                .shipment(shipment)
                .build();

        locationPingRepository.save(ping);

        if (shipment.getStatus() == ShipmentStatus.AWAITING_PICKUP) {
            shipment.setStatus(ShipmentStatus.IN_TRANSIT);
            shipmentRepository.save(shipment);
        }

       
        messagingTemplate.convertAndSend(
            "/topic/track/" + shipment.getId(), ping
        );
    }

    public LocationPing getLastLocation(Long shipmentId) {
        Shipment shipment = shipmentRepository.findById(shipmentId)
                .orElseThrow(() -> new RuntimeException("Shipment not found"));

        return locationPingRepository
                .findByShipmentOrderByTimestampDesc(shipment)
                .stream()
                .findFirst()
                .orElseThrow(() -> new RuntimeException("No location data yet"));
    }
}