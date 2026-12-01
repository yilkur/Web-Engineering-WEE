package com.example.vibe.presentation.dto;

import jakarta.json.bind.annotation.JsonbNillable;

@JsonbNillable
public class AverageValuesData {
    private Double total;
    private Double male;
    private Double female;

    public AverageValuesData() {
    }

    public AverageValuesData(Double total, Double male, Double female) {
        this.total = total;
        this.male = male;
        this.female = female;
    }

    public Double getTotal() {
        return total;
    }

    public void setTotal(Double total) {
        this.total = total;
    }

    public Double getMale() {
        return male;
    }

    public void setMale(Double male) {
        this.male = male;
    }

    public Double getFemale() {
        return female;
    }

    public void setFemale(Double female) {
        this.female = female;
    }
}
