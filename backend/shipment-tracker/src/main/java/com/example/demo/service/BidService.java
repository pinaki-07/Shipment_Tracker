package com.example.demo.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.Entities.Bid;
import com.example.demo.Entities.Shipment;
import com.example.demo.Entities.User;
import com.example.demo.dto.BidRequest;
import com.example.demo.enums.BidStatus;
import com.example.demo.enums.ShipmentStatus;
import com.example.demo.repository.BidRepository;
import com.example.demo.repository.ShipmentRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class BidService {

	@Autowired
    private final BidRepository bidRepository;
	@Autowired
    private final ShipmentRepository shipmentRepository;

    public Bid placeBid(BidRequest request, User carrier) {
        Optional<Shipment> shipment = shipmentRepository
                .findById(request.getShipmentId());

        if (shipment.get().getStatus() != ShipmentStatus.OPEN) {
            throw new RuntimeException("Shipment is no longer accepting bids");
        }

        Bid bid = Bid.builder()
                .quotedPrice(request.getQuotedPrice())
                .status(BidStatus.PENDING)
                .carrier(carrier)
                .shipment(shipment.get())
                .createdAt(LocalDateTime.now())
                .build();

        return bidRepository.save(bid);
    }

    public List<Bid> getBidsForShipment(Long shipmentId) {
        Shipment shipment = shipmentRepository.findById(shipmentId)
                .orElseThrow(() ->
                    new RuntimeException("Shipment not found"));
        return bidRepository.findByShipment(shipment);
    }

    public Bid acceptBid(Long bidId, User shipper) {
        Bid acceptedBid = bidRepository.findById(bidId)
                .orElseThrow(() ->
                    new RuntimeException("Bid not found"));

        Shipment shipment = acceptedBid.getShipment();

        if (!shipment.getShipper().getId().equals(shipper.getId())) {
            throw new RuntimeException("You don't own this shipment");
        }

        List<Bid> allBids = bidRepository.findByShipment(shipment);
        for (Bid bid : allBids) {
            if (!bid.getId().equals(bidId)) {
                bid.setStatus(BidStatus.REJECTED);
                bidRepository.save(bid);
            }
        }

        acceptedBid.setStatus(BidStatus.ACCEPTED);
        bidRepository.save(acceptedBid);

        shipment.setStatus(ShipmentStatus.AWAITING_PICKUP);
        shipment.setAssignedCarrier(acceptedBid.getCarrier());
        shipmentRepository.save(shipment);

        return acceptedBid;
    }
}