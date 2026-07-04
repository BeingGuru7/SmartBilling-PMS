package com.smartbilling.pms.repository;

import com.smartbilling.pms.domain.entity.Business;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BusinessRepository extends JpaRepository<Business, Long> {
}
