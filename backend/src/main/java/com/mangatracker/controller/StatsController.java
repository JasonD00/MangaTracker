package com.mangatracker.controller;

import com.mangatracker.service.StatsService;
import com.mangatracker.stats.CollectionStats;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/*

        controller class

        basic get() request added

 */

@RestController
@RequestMapping("/api/series/{series_id}/stats")
@RequiredArgsConstructor
public class StatsController {

    private final StatsService statsService;

    // get the collection of stats for series by series id
    @GetMapping
    public CollectionStats get(@PathVariable Long series_id) {
        return statsService.statsFor(series_id);
    }
}
