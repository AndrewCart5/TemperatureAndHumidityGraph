package com.protolabs.demo;
import java.util.List;
public class BinarySearch {
    public static int FindIndexBinarySearch(List<SensorData> list, SensorData newData) {
        int low = 0;
        int high = list.size() - 1;
        while (low <= high) {
            int mid = (low + high) / 2;
            int cmp = list.get(mid).getTimestamp().compareTo(newData.getTimestamp());
            if (cmp < 0) {
                low = mid + 1;
            } else if (cmp > 0) {
                high = mid - 1;
            } else {
                return mid; // exact match
            }
        }
        return low;
    }
}