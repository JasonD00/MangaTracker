package com.mangatracker.stats;

/*
        Stats Layer (DTO) - tracking details per manga volume

        volumeNumber - Number of volumes
        owned        - Owner status
        read         - Read status
 */

public record VolumeInfo (
        int volumeNumber,
        boolean owned,
        boolean read
){

}
