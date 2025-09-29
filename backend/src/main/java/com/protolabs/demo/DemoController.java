package com.protolabs.demo;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;
import java.io.BufferedReader;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.core.io.Resource;
import org.springframework.core.io.support.PathMatchingResourcePatternResolver;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
public class DemoController {

    @GetMapping("/GetHumidityTemperature")
    public List<SensorData> getSensorData() {
        ArrayList<SensorData> sensorDataList = new ArrayList<>();
        System.out.println("Reading CSV files");
        try {
            String classpathRoot = getClass().getClassLoader().getResource("") != null ? getClass().getClassLoader().getResource("").getPath() : "(not found)";
            System.out.println("Classpath root: " + classpathRoot);
            PathMatchingResourcePatternResolver resolver = new PathMatchingResourcePatternResolver();
            Resource[] resources = resolver.getResources("classpath*:*.csv");

            System.out.println("CSV files found:");
            for (Resource resource : resources) {
                System.out.println("- " + resource.getFilename());
             try (InputStream is = resource.getInputStream();
                 BufferedReader reader = new BufferedReader(new InputStreamReader(is, StandardCharsets.UTF_8))) {

                    List<String> lines = reader.lines().collect(Collectors.toList());

                    for (String line : lines) {
                        String[] parts = line.split(",");
                        boolean isValid = false;
                        if (parts.length == 3) {
                            // Verify that each part is in the correct format
                            String timestampStr = parts[0].trim();
                            String humidityStr = parts[1].trim();
                            String temperatureStr = parts[2].trim();

                            // Regex for YYYY-MM-DD HH:mm:ss
                            String timestampRegex = "^\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}$";
                            // Regex for number with single decimal place (e.g., 12.3)
                            String numberOneDecimalRegex = "^-?\\d+\\.\\d$";
                            // Regex for percentage with single decimal place (e.g., 45.6)
                            String percentOneDecimalRegex = "^-?\\d+\\.\\d$";

                            if (timestampStr.matches(timestampRegex)
                                    && humidityStr.matches(numberOneDecimalRegex)
                                    && temperatureStr.matches(percentOneDecimalRegex)) {
                                isValid = true;
                                Timestamp timestamp = Timestamp.valueOf(timestampStr);
                                double humidity = Double.parseDouble(humidityStr);
                                double temperature = Double.parseDouble(temperatureStr);

                                // Use binary search utility to find correct index
                                SensorData newData = new SensorData(timestamp, humidity, temperature);
                                int insertIdx = BinarySearch.FindIndexBinarySearch(sensorDataList, newData);
                                sensorDataList.add(insertIdx, newData);
                            }
                        }
                        System.out.println("Processed row: '" + line + "' | Valid: " + isValid);
                    }
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

        return sensorDataList;
    }
}
