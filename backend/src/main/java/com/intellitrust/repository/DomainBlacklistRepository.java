package com.intellitrust.repository;

import com.intellitrust.entity.DomainBlacklist;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface DomainBlacklistRepository extends JpaRepository<DomainBlacklist, Long> {
    Optional<DomainBlacklist> findByDomain(String domain);
    boolean existsByDomain(String domain);
}
