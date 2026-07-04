package com.smartbilling.pms.repository;

import com.smartbilling.pms.domain.entity.Bill;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BillRepository extends JpaRepository<Bill, Long> {
}
