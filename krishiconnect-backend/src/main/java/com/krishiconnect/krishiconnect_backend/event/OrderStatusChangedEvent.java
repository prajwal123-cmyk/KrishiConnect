package com.krishiconnect.krishiconnect_backend.event;

import com.krishiconnect.krishiconnect_backend.dto.OrderResponse;

public record OrderStatusChangedEvent(OrderResponse order) {
}