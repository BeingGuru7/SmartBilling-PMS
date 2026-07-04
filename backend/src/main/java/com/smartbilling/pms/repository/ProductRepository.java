package com.smartbilling.pms.repository;

import com.smartbilling.pms.domain.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {
}
