package com.mangatracker.dto;

/*
        VolumeResponse - DTO returned

        Maps from Volume entity



        id              - Database primary key
        seriesId        - Parent series foreign key ID
        volumeNumber    - Number of the volume
        owned           - If the volume is owned
        read            - If the volume has been read
*/

public record VolumeResponse (
        Long id,
        Long seriesId,
        Integer volumeNumber,
        boolean owned,
        boolean read
){
}
