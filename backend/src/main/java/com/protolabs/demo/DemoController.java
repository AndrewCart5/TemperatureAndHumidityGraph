package com.protolabs.demo;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class DemoController {
    @GetMapping("/test")
    public List<String> greet() {
        return List.of("Items", "from", "the", "server");
    }
}
