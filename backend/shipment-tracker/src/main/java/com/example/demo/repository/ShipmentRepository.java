package com.example.demo.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.Entities.Shipment;
import com.example.demo.Entities.User;
import com.example.demo.enums.ShipmentStatus;

@Repository
public interface ShipmentRepository extends JpaRepository<Shipment, Long> {
    List<Shipment> findByStatus(ShipmentStatus status);
    Optional<Shipment> findByTrackingId(String trackingId);
    List<Shipment> findByShipper(User shipper);
    
    Optional<Shipment> findById(Long id);
}