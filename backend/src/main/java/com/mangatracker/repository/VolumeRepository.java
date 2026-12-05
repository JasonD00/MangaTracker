package com.mangatracker.repository;

import com.mangatracker.entity.Volume;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.CrudRepository;

import java.util.List;
import java.util.Optional;

public interface VolumeRepository extends JpaRepository<Volume, Long> {

    List<Volume> findBySeriesIdOrderByVolumeNumber(Long seriesId);

    Optional<Volume> findByIdAndSeriesId(Long id, Long seriesId);

    boolean existsBySeriesIdAndVolumeNumber(Long seriesId, Integer volumeNumber);
}
