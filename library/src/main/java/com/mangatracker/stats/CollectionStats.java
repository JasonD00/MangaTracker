package com.mangatracker.stats;

import java.util.List;

/*
        Stats Layer (DTO)  - ownership and reading progress for manga collection

 */

public record CollectionStats (
    int totalVolumes, // num of volumes in a series
    int ownedCount, // num of volumes owned
    int readCount,// num of volumes read
    List<Integer> missingVolumes, // List of volume numbers not owned
    List<Integer> unreadOwnedVolumes, // List of owned volume number not read
    Integer nextToRead, // next volume number to read
    double collectionPercent, // percent of total volumes owned
    double readPercent // percent of volumes read
){
}
