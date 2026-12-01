package com.example.vibe.presentation.dto;

import jakarta.json.bind.annotation.JsonbNillable;

@JsonbNillable
public class StatisticsData {
    private Long id;
    private String name;
    private String code;
    private Integer rank;
    private AverageValuesData averageValues;

    public StatisticsData() {
    }

    public StatisticsData(String name, String code, Integer rank, AverageValuesData averageValues) {
        this(null, name, code, rank, averageValues);
    }

    public StatisticsData(Long id, String name, String code, Integer rank, AverageValuesData averageValues) {
        this.id = id;
        this.name = name;
        this.code = code;
        this.rank = rank;
        this.averageValues = averageValues;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public Integer getRank() {
        return rank;
    }

    public void setRank(Integer rank) {
        this.rank = rank;
    }

    public AverageValuesData getAverageValues() {
        return averageValues;
    }

    public void setAverageValues(AverageValuesData averageValues) {
        this.averageValues = averageValues;
    }
}
