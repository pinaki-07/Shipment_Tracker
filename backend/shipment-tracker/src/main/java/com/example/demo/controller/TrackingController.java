package com.example.demo.controller;


import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Entities.LocationPing;
import com.example.demo.Entities.Shipment;
import com.example.demo.dto.LocationRequest;
import com.example.demo.service.ShipmentService;
import com.example.demo.service.TrackingService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/track")
@RequiredArgsConstructor
public class TrackingController {

    private final TrackingService trackingService;
    private final ShipmentService shipmentService;

    @GetMapping("/{trackingId}")
    public ResponseEntity<Shipment> track(
            @PathVariable String trackingId) {
        return ResponseEntity.ok(
            shipmentService.trackShipment(trackingId)
        );
    }

    @PostMapping("/location")
    public ResponseEntity<String> sendLocation(
            @RequestBody LocationRequest request) {
        trackingService.sendLocation(request);
        return ResponseEntity.ok("Location updated");
    }

    @GetMapping("/location/{shipmentId}")
    public ResponseEntity<LocationPing> getLastLocation(
            @PathVariable Long shipmentId) {
        return ResponseEntity.ok(
            trackingService.getLastLocation(shipmentId)
        );
    }
}