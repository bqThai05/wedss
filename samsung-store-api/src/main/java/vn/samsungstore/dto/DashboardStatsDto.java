// src/main/java/vn/samsungstore/dto/DashboardStatsDto.java
package vn.samsungstore.dto;

import lombok.Data;
import java.math.BigDecimal;

@Data
public class DashboardStatsDto {
    private BigDecimal totalRevenue; // Tổng doanh thu
    private long totalOrders;      // Tổng số đơn hàng
    private long totalCustomers;   // Tổng số khách hàng
}