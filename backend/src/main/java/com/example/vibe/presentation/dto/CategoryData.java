package com.example.vibe.presentation.dto;

import jakarta.json.bind.annotation.JsonbNillable;

@JsonbNillable
public class CategoryData {
    private Long id;
    private String category;
    private String specific;
    private Double min;
    private Double max;

    public CategoryData() {}

    public CategoryData(String category, String specific, Double min, Double max) {
        this(null, category, specific, min, max);
    }

    public CategoryData(Long id, String category, String specific, Double min, Double max) {
        this.id = id;
        this.category = category;
        this.specific = specific;
        this.min = min;
        this.max = max;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getSpecific() {
        return specific;
    }

    public void setSpecific(String specific) {
        this.specific = specific;
    }

    public Double getMin() {
        return min;
    }

    public void setMin(Double min) {
        this.min = min;
    }

    public Double getMax() {
        return max;
    }

    public void setMax(Double max) {
        this.max = max;
    }
}
