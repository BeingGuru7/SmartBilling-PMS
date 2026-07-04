package com.smartbilling.pms.dto.business;

import com.smartbilling.pms.domain.enums.BusinessType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import java.math.BigDecimal;

public record BusinessRequest(
        @NotBlank String name,
        @NotNull BusinessType type,
        @NotBlank @Pattern(regexp = "^[A-Z]{3,5}$") String currency,
        boolean taxEnabled,
        BigDecimal taxRate) {
}
