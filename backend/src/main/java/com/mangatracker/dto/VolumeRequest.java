package com.mangatracker.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

/*
        VolumeRequest - DTO for creating/updating a Volume

        volumeNumber    - must be filled, minimum 1
        owned           - optional boolean, defaults to false
        read            - optional boolean, defaults to false
*/

public record VolumeRequest (
        @NotNull(message = "Volume number is required")
        @Min(value = 1, message = "Volume number must be 1 minimum")
        Integer volumeNumber,

        boolean owned,

        boolean read

){



}

