package com.example.demo.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.Entities.Bid;
import com.example.demo.Entities.Shipment;
import com.example.demo.enums.BidStatus;

@Repository
public interface BidRepository extends JpaRepository<Bid, Long> {
    List<Bid> findByShipment(Shipment shipment);
    List<Bid> findByShipmentAndStatus(Shipment shipment, BidStatus status);
}
