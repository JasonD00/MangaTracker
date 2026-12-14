package com.mangatracker.service;

import com.mangatracker.entity.Series;
import com.mangatracker.exception.ResourceNotFoundException;
import com.mangatracker.repository.SeriesRepository;
import com.mangatracker.repository.VolumeRepository;
import com.mangatracker.stats.CollectionAnalyser;
import com.mangatracker.stats.CollectionStats;
import com.mangatracker.stats.VolumeInfo;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/*

        Service Layer - Business Logic
        get series and volume records for collection stats

        statsFor() - fetch series by volume and id

 */

@Service
@Transactional(readOnly = true)
@RequiredArgsConstructor
public class StatsService {

    private final SeriesRepository seriesRepository;
    private final VolumeRepository volumeRepository;

    // get the series and volumes by series id
    public CollectionStats statsFor(Long seriesId) {
        // fetch the series or throw exception if id doesnt exist
        Series series = seriesRepository.findById(seriesId)
                .orElseThrow(() -> new ResourceNotFoundException("Series not found, with id: " + seriesId));

        // load the volumes by volume number and map to VolumeInfo
        List<VolumeInfo> volumes = volumeRepository.findBySeriesIdOrderByVolumeNumber(seriesId)
                .stream()
                .map(v -> new VolumeInfo(v.getVolumeNumber(), v.isOwned(), v.isRead()))
                .toList();

        return CollectionAnalyser.analyse(volumes, series.getTotalVolumes());
    }
}
