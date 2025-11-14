package vn.samsungstore.mapper;

import vn.samsungstore.dto.OrderItemResponseDto;
import vn.samsungstore.dto.OrderResponseDto;
import vn.samsungstore.entity.Order;
import vn.samsungstore.entity.OrderItem;

import java.util.stream.Collectors;

public class OrderMapper {

    public static OrderResponseDto toDto(Order order) {
        if (order == null) return null;

        OrderResponseDto dto = new OrderResponseDto();
        dto.setId(order.getId());
        dto.setOrderDate(order.getOrderDate());
        dto.setTotalAmount(order.getTotalAmount());
        dto.setStatus(order.getStatus());
        dto.setOrderItems(order.getOrderItems().stream()
                .map(OrderMapper::toOrderItemDto)
                .collect(Collectors.toList()));

        return dto;
    }

    private static OrderItemResponseDto toOrderItemDto(OrderItem item) {
        if (item == null) return null;

        OrderItemResponseDto dto = new OrderItemResponseDto();
        dto.setQuantity(item.getQuantity());
        dto.setPriceAtPurchase(item.getPriceAtPurchase());

        if (item.getProductVariant() != null && item.getProductVariant().getProduct() != null) {
            dto.setProductName(item.getProductVariant().getProduct().getName());
            dto.setImageUrl(item.getProductVariant().getProduct().getImageUrl());
        }

        return dto;
    }
}