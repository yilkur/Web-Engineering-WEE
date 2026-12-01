package com.example.vibe.presentation.rest;

import com.example.vibe.presentation.dto.AverageValuesData;
import com.example.vibe.presentation.dto.StatisticsData;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;

import java.util.ArrayList;
import java.util.List;

@Path("/statistics")
@Produces(MediaType.APPLICATION_JSON)
public class StatisticsResource {
    private final static List<StatisticsData> statistics;
    private static Long nextId;

    static {
        nextId = 1L;
        statistics = new ArrayList<>();
        statistics.add(new StatisticsData(nextId++, "Austria", "AT", 118, new AverageValuesData(25.4, 26.5, 24.4)));
        statistics.add(new StatisticsData(nextId++, "Belgium", "BE", 113, new AverageValuesData(25.5, 26.2, 24.7)));
        statistics.add(new StatisticsData(nextId++, "Czechia", "CZ", 55, new AverageValuesData(26.9, 27.8, 26.0)));
        statistics.add(new StatisticsData(nextId++, "France", "FR", 123, new AverageValuesData(25.3, 26.1, 24.6)));
        statistics.add(new StatisticsData(nextId++, "Germany", "DE", 79, new AverageValuesData(26.3, 27.0, 25.6)));
        statistics.add(new StatisticsData(nextId++, "Hong Kong", "HK", null, new AverageValuesData(null, null, null)));
        statistics.add(new StatisticsData(nextId++, "Italy", "IT", 124, new AverageValuesData(25.3, 26.1, 24.5)));
        statistics.add(new StatisticsData(nextId++, "Liechtenstein", "LI", null, new AverageValuesData(null, null, null)));
        statistics.add(new StatisticsData(nextId++, "Spain", "ES", 63, new AverageValuesData(26.7, 27.4, 26.0)));
        statistics.add(new StatisticsData(nextId++, "Sweden", "SE", 105, new AverageValuesData(25.8, 26.7, 24.9)));
        statistics.add(new StatisticsData(nextId++, "Switzerland", "CH", 125, new AverageValuesData(25.3, 26.7, 23.8)));
        statistics.add(new StatisticsData(nextId++, "Taiwan", "TW", null, new AverageValuesData(null, null, null)));
        statistics.add(new StatisticsData(nextId++, "Turkey", "TR", 31, new AverageValuesData(27.8, 27.1, 28.5)));
        statistics.add(new StatisticsData(nextId++, "United Kingdom", "GB", 40, new AverageValuesData(27.3, 27.5, 27.1)));
        statistics.add(new StatisticsData(nextId++, "United States", "US", 20, new AverageValuesData(28.8, 28.8, 28.8)));
        statistics.add(new StatisticsData(nextId++, "Vatican City", "VA", null, new AverageValuesData(null, null, null)));
    }

    @GET
    public Response getAllStatistics() {
        return Response.ok(statistics).build();
    }
}
