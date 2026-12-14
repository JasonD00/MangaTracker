package com.mangatracker.stats;

import java.util.ArrayList;
import java.util.List;
import java.util.TreeMap;

/*

        Stats utility - analyse List of volumeInfo (Reading statistics)

        analyse()           - calculate CollectionStats
        indexByNumber()     - helper to sort volumes by volumes number
        percent()           - calculate percent rounded to 1 decimal place

 */
public final class CollectionAnalyser {

    private CollectionAnalyser() {
    }

    // track volumes and compare the total and return the actual num
    public static CollectionStats analyse(List<VolumeInfo> volumes, Integer declaredTotal) {
        if (declaredTotal != null && declaredTotal < 0) { // make sure that declaredTotal is not negative
            throw new IllegalArgumentException("Declared total volumes cannot be negative");
        }

        // volumes sorted by number and checked for dupes
        TreeMap<Integer, VolumeInfo> byNumber = indexByNumber(volumes);

        // if bynumber is empty then the highest tracked is 0
        int highestTracked = byNumber.isEmpty() ? 0 : byNumber.lastKey();
        // else set the highesttracked to the last key of byNumber
        int total = declaredTotal == null ? highestTracked : Math.max(declaredTotal, highestTracked);


        int ownedCount = 0;
        int readCount = 0;
        List<Integer> unreadOwned = new ArrayList<>();
        for (VolumeInfo v : byNumber.values()) {
            if (v.owned()) { // if this is true
                ownedCount++; // add to the onwed count
                if (!v.read()) { // if its not
                    unreadOwned.add(v.volumeNumber()); // add to unread
                }
            }
            if (v.read()) { // read is true
                readCount++; // add to readCount
            }
        }


        List<Integer> missing = new ArrayList<>();
        for (int n = 1; n <= total; n++) { // from 1 to max
            VolumeInfo v = byNumber.get(n); // get the volume
            if (v == null || !v.owned()) { // if it doesnt exisr
                missing.add(n); // add to missing
            }
        }

        // if unread is empty, set nextRead to the first idnex of unread
        Integer nextToRead = unreadOwned.isEmpty() ? null : unreadOwned.get(0);

        // return the collection
        return new CollectionStats(
                total,
                ownedCount,
                readCount,
                List.copyOf(missing),
                List.copyOf(unreadOwned),
                nextToRead,
                percent(ownedCount, total),
                percent(readCount, total));
    }

    // volumes sorted by a treemap, vol number and
    private static TreeMap<Integer, VolumeInfo> indexByNumber(List<VolumeInfo> volumes) {
        TreeMap<Integer, VolumeInfo> byNumber = new TreeMap<>(); // byNumber is empty (Integer and VolumeInfo)
        if (volumes == null) { // if volumes is null return byNumber
            return byNumber;
        }
        for (VolumeInfo v : volumes) {
            if (v.volumeNumber() < 1) { // if v is < 1
                // throw exception
                throw new IllegalArgumentException("Volume numbers start at 1, got " + v.volumeNumber());
            }
            // if an already existing value is there, throw dupliacte error message
            if (byNumber.put(v.volumeNumber(), v) != null) {
                throw new IllegalArgumentException("Duplicate volume number " + v.volumeNumber());
            }
        }
        return byNumber;
    }

    // calc percentage rounded to one decimal place
    private static double percent(int part, int total) {
        if (total == 0) { // if total is 0
            return 0.0; // return it
        }
        return Math.round(part * 1000.0 / total) / 10.0; // otherwise round it
    }
}