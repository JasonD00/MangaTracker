package com.mangatracker.service;

import com.mangatracker.dto.VolumeRequest;
import com.mangatracker.dto.VolumeResponse;

import com.mangatracker.entity.Series;
import com.mangatracker.entity.Volume;
import com.mangatracker.exception.DuplicateResourceException;
import com.mangatracker.repository.SeriesRepository;
import com.mangatracker.repository.VolumeRepository;
import com.mangatracker.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;


import java.util.List;

/*

            VolumeService

            findBySeries(seriesId)          - returns list of volumes for a series
            create(seriesId, vreq)           - creates new volume in a series
            update(seriesId, id, vreq)       - updates existing volume in a series
            delete(seriesId, id)            - deletes volume from a series

            Helpers:

            getOrThrow(seriesId, volumeId)
            ensureSeriesExists(seriesId)
            ensureNumberFree(seriesId, volumeNumber)
            seriesNotFound(seriesId)
            toResponse
*/

    @Service
    @Transactional
    @RequiredArgsConstructor
    public class VolumeService {

        private final VolumeRepository volumeRepository;
        private final SeriesRepository seriesRepository;

        // Find all volumes in a series ordered by number - is read only
        @Transactional(readOnly = true)
        public List<VolumeResponse> findBySeries(Long seriesId) {
            ensureSeriesExists(seriesId); // verify series exists first
            // for each volume, add to response list
            return volumeRepository.findBySeriesIdOrderByVolumeNumber(seriesId)
                    .stream().map(this::toResponse).toList();
        }

        // Create a new volume entry in a series
        public VolumeResponse create(Long seriesId, VolumeRequest volumeRequest) {
            Series series = seriesRepository.findById(seriesId).orElseThrow(() -> seriesNotFound(seriesId)); // fetch series or throw

            ensureNumberFree (seriesId, volumeRequest.volumeNumber()); // prevent duplicate volume numbers

            Volume volume = Volume.builder() // build volume entity
                    .series(series)
                    .volumeNumber(volumeRequest.volumeNumber())
                    .owned(volumeRequest.owned())
                    .read(volumeRequest.read())
                    .build();
            return toResponse(volumeRepository.save(volume)); // save and return response

        }

        public VolumeResponse update(Long seriesId, Long volumeId, VolumeRequest volumeRequest) {
            Volume volume = getOrThrow(seriesId, volumeId);
            // only check duplicate number if the volume number changed
            if(!volume.getVolumeNumber().equals(volumeRequest.volumeNumber())) {
                ensureNumberFree (seriesId, volumeRequest.volumeNumber());
            }
            volume.setVolumeNumber(volumeRequest.volumeNumber());
            volume.setOwned(volumeRequest.owned());
            volume.setRead(volumeRequest.read());
            return toResponse(volumeRepository.save(volume));
        }

        // Delete a volume record by series ID and volume ID
        public void delete(Long seriesId, Long volumeId) {
            volumeRepository.delete(getOrThrow(seriesId, volumeId));
        }

        // Find the volume in the series or throw ResourceNotFoundException
        private Volume getOrThrow(Long seriesId, Long volumeId) {
            return volumeRepository.findByIdAndSeriesId(volumeId, seriesId)
                    .orElseThrow(() -> new ResourceNotFoundException(
                            "Volume " + volumeId + " not found in series " + seriesId));
        }

        // Check that the parent series exists
        public void ensureSeriesExists(Long seriesId) {
            if (!seriesRepository.existsById(seriesId)) {
                throw seriesNotFound(seriesId);
            }
        }

        // Check that the volume number is not already taken in the series
        public void ensureNumberFree(Long seriesId, int volumeNumber) {
            if (volumeRepository.existsBySeriesIdAndVolumeNumber(seriesId, volumeNumber)) {
                throw new DuplicateResourceException("Volume " + volumeNumber + " already exists");

            }
        }

        // ResourceNotFoundException for a missing series
        private ResourceNotFoundException seriesNotFound(Long seriesId) {
            return new  ResourceNotFoundException("Series " + seriesId );

        }


        // Converts Entities to VolumeResponse
        private VolumeResponse toResponse(Volume volume) {
            return new VolumeResponse(
            volume.getId(),
            volume.getSeries().getId(),
            volume.getVolumeNumber(),
            volume.isOwned(),
            volume.isRead());

        }
    }
