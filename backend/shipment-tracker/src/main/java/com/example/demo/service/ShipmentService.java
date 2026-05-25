package com.example.demo.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.Entities.Shipment;
import com.example.demo.Entities.User;
import com.example.demo.dto.ShipmentRequest;
import com.example.demo.enums.ShipmentStatus;
import com.example.demo.repository.ShipmentRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ShipmentService {

	@Autowired
    private final ShipmentRepository shipmentRepository;

    public Shipment createShipment(ShipmentRequest request, User shipper) {
        Shipment shipment = Shipment.builder()
                .origin(request.getOrigin())
                .destination(request.getDestination())
                .cargoWeight(request.getCargoWeight())
                .cargoType(request.getCargoType())
                .budget(request.getBudget())
                .status(ShipmentStatus.OPEN)
                .trackingId(UUID.randomUUID().toString())
                .shipper(shipper)
                .createdAt(LocalDateTime.now())
                .build();

        return shipmentRepository.save(shipment);
    }

    public List<Shipment> getAllOpenShipments() {
        return shipmentRepository.findByStatus(ShipmentStatus.OPEN);
    }

    public List<Shipment> getMyShipments(User shipper) {
        return shipmentRepository.findByShipper(shipper);
    }

    public Shipment trackShipment(String trackingId) {
        return shipmentRepository.findByTrackingId(trackingId)
                .orElseThrow(() -> new RuntimeException("Shipment not found"));
    }

    public Shipment updateStatus(Long shipmentId, ShipmentStatus status) {
        Shipment shipment = shipmentRepository.findById(shipmentId)
                .orElseThrow(() -> new RuntimeException("Shipment not found"));
        shipment.setStatus(status);
        return shipmentRepository.save(shipment);
    }
}