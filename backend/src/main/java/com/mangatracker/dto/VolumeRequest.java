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

        Boolean owned,

        Boolean read
)
{
/*
        defaults missing JSON booleans to false
        Ref: https://stackoverflow.com/questions/79854395/spring-boot-4-jackson-deserialization-behaves-differently-cannot-map-null-into

        Added after integration tests (unknownSeries_returns404 and invalidNumber_returns400)
        If owned or read are left out of the request JSON, Jackson sets them to null.
        This runs before the record is created and turns any null into false
        so the service and database never crash on a null boolean.
 */

        // Default JSON booleans to false so primitive entity fields never receive null
        public VolumeRequest {
                owned = owned != null && owned;
                read = read != null && read;
        }

}

