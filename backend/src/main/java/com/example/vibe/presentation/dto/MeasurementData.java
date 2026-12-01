package com.example.vibe.presentation.dto;

import jakarta.json.bind.annotation.JsonbDateFormat;

import java.time.LocalDate;

public class MeasurementData {
    private Long id;

    @JsonbDateFormat("dd.MM.yyyy")
    private LocalDate date;

    private String user;
    private Double height;
    private Double weight;

    public MeasurementData() {
    }

    public MeasurementData(LocalDate date, String user, Double height, Double weight) {
        this(null, date, user, height, weight);
    }

    public MeasurementData(Long id, LocalDate date, String user, Double height, Double weight) {
        this.id = id;
        this.date = date;
        this.user = user;
        this.height = height;
        this.weight = weight;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public String getUser() {
        return user;
    }

    public void setUser(String user) {
        this.user = user;
    }

    public Double getHeight() {
        return height;
    }

    public void setHeight(Double height) {
        this.height = height;
    }

    public Double getWeight() {
        return weight;
    }

    public void setWeight(Double weight) {
        this.weight = weight;
    }
}
