// src/main/java/vn/samsungstore/service/impl/DashboardServiceImpl.java
package vn.samsungstore.service.impl;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import vn.samsungstore.dto.DashboardStatsDto;
import vn.samsungstore.repository.OrderRepository;
import vn.samsungstore.repository.UserRepository;
import vn.samsungstore.service.DashboardService;

import java.math.BigDecimal;

@Service
@RequiredArgsConstructor
public class DashboardServiceImpl implements DashboardService {

    private final OrderRepository orderRepository;
    private final UserRepository userRepository;

    @Override
    public DashboardStatsDto getDashboardStats() {
        DashboardStatsDto stats = new DashboardStatsDto();

        BigDecimal totalRevenue = orderRepository.findTotalRevenue();
        stats.setTotalRevenue(totalRevenue != null ? totalRevenue : BigDecimal.ZERO);
        stats.setTotalOrders(orderRepository.count());
        stats.setTotalCustomers(userRepository.countByUserRole());

        return stats;
    }
}