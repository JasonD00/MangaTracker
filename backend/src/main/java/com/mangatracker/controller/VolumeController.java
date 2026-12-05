package com.mangatracker.controller;


import com.mangatracker.dto.VolumeRequest;
import com.mangatracker.dto.VolumeResponse;
import com.mangatracker.service.VolumeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/*
        Controller Layer (Volume)

        RestController Class

        getAll()    - Get Request
        create()    - POST
        update()    - PUT
        delete()    - DELETE
 */

    @RestController
    @RequestMapping("/api/series/{seriesId}/volumes")
    @RequiredArgsConstructor
    public class VolumeController {

        private final VolumeService service;

        // Get all volumes for a series
        @GetMapping
        public List<VolumeResponse> getAll(@PathVariable Long seriesId) {
            return service.findBySeries(seriesId);
        }

        // Create a new volume in a series
        @PostMapping
        @ResponseStatus(HttpStatus.CREATED) // (201)
        public VolumeResponse create(@PathVariable Long seriesId,
                                     @Valid @RequestBody VolumeRequest request) {
            return service.create(seriesId, request);
        }

        // Update an existing volume
        @PutMapping("/{volumeId}")
        public VolumeResponse update(@PathVariable Long seriesId,
                                     @PathVariable Long volumeId,
                                     @Valid @RequestBody VolumeRequest request) {
            return service.update(seriesId, volumeId, request);
        }

        // Delete a volume
        @DeleteMapping("/{volumeId}")
        @ResponseStatus(HttpStatus.NO_CONTENT) // (204)
        public void delete(@PathVariable Long seriesId, @PathVariable Long volumeId) {
            service.delete(seriesId, volumeId);
        }
    }

