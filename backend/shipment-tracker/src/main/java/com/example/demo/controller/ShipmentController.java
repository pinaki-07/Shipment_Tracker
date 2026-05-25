package com.example.demo.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Entities.Shipment;
import com.example.demo.Entities.User;
import com.example.demo.dto.ShipmentRequest;
import com.example.demo.enums.ShipmentStatus;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.ShipmentService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/shipments")
@RequiredArgsConstructor
public class ShipmentController {

    private final ShipmentService shipmentService;
    private final UserRepository userRepository;

    @PostMapping("/create")
    public ResponseEntity<Shipment> create(
            @RequestBody @Valid ShipmentRequest request,
            Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        return ResponseEntity.ok(
                shipmentService.createShipment(request, user)
        );
    }

    @GetMapping("/open")
    public ResponseEntity<List<Shipment>> getOpen() {
        return ResponseEntity.ok(
                shipmentService.getAllOpenShipments()
        );
    }

    @GetMapping("/mine")
    public ResponseEntity<List<Shipment>> getMine(
            Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        return ResponseEntity.ok(
                shipmentService.getMyShipments(user)
        );
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Shipment> updateStatus(
            @PathVariable Long id,
            @RequestParam ShipmentStatus status) {

        return ResponseEntity.ok(
                shipmentService.updateStatus(id, status)
        );
    }
}