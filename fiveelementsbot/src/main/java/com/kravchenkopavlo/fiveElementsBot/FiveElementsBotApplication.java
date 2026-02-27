package com.kravchenkopavlo.fiveElementsBot;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.PropertySource;

@SpringBootApplication
@ComponentScan(basePackages = {"com.kravchenkopavlo.fiveElementsBot*"})
@PropertySource(value = {"classpath:application.properties"})
public class FiveElementsBotApplication {

	public static void main(String[] args) {
		SpringApplication.run(FiveElementsBotApplication.class, args);
	}

}
