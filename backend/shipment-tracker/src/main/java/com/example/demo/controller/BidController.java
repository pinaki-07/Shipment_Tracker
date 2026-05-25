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
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Entities.Bid;
import com.example.demo.Entities.User;
import com.example.demo.dto.BidRequest;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.BidService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/bids")
@RequiredArgsConstructor
public class BidController {

    private final BidService bidService;
    private final UserRepository userRepository;

    @PostMapping("/place")
    public ResponseEntity<Bid> placeBid(
            @RequestBody BidRequest request,
            Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        return ResponseEntity.ok(
                bidService.placeBid(request, user)
        );
    }

    @GetMapping("/shipment/{shipmentId}")
    public ResponseEntity<List<Bid>> getBids(
            @PathVariable Long shipmentId) {

        return ResponseEntity.ok(
                bidService.getBidsForShipment(shipmentId)
        );
    }

    @PutMapping("/{bidId}/accept")
    public ResponseEntity<Bid> acceptBid(
            @PathVariable Long bidId,
            Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        return ResponseEntity.ok(
                bidService.acceptBid(bidId, user)
        );
    }
}