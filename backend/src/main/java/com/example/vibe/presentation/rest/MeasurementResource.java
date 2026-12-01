package com.example.vibe.presentation.rest;

import com.example.vibe.presentation.dto.MeasurementData;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.core.UriInfo;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Path("/measurements")
@Produces(MediaType.APPLICATION_JSON)
public class MeasurementResource {
    @Context
    private UriInfo uriInfo;

    private final static List<MeasurementData> measurements;
    private static Long nextId;

    static {
        nextId = 1L;
        measurements = new ArrayList<>();
        measurements.add(new MeasurementData(nextId++, LocalDate.of(2025, 12, 1), "felix", 180.0, 80.0));
        measurements.add(new MeasurementData(nextId++, LocalDate.of(2025, 12, 1), "beate", 150.0, 50.0));
        measurements.add(new MeasurementData(nextId++, LocalDate.of(2025, 12, 15), "felix", 180.0, 78.5));
        measurements.add(new MeasurementData(nextId++, LocalDate.of(2025, 12, 15), "beate", 150.0, 51.0));
        measurements.add(new MeasurementData(nextId++, LocalDate.of(2026, 1, 5), "fhuber", 175.0, 85.0));
        measurements.add(new MeasurementData(nextId++, LocalDate.of(2026, 1, 12), "felix", 180.0, 77.0));
    }

    @GET
    public Response getAllMeasurements() {
        return Response.ok(measurements).build();
    }

    @POST
    @Consumes(MediaType.APPLICATION_JSON)
    public Response createMeasurements(MeasurementData measurementData) {
        if (!isValid(measurementData)) {
            return Response.status(Response.Status.BAD_REQUEST).build();
        }

        var id = nextId++;
        measurementData.setId(id);
        measurements.add(measurementData);
        var location = uriInfo
                .getAbsolutePathBuilder()
                .path(String.valueOf(id))
                .build();
        return Response.created(location).build();
    }

    // same limits as the form in the frontend (views/calculate.html)
    private static boolean isValid(MeasurementData measurement) {
        if (measurement == null) {
            return false;
        }

        var date = measurement.getDate();
        var user = measurement.getUser();
        var height = measurement.getHeight();
        var weight = measurement.getWeight();

        return date != null && !date.isAfter(LocalDate.now())
                && user != null && user.matches("\\S{1,50}")
                && height != null && height >= 50 && height <= 300
                && weight != null && weight >= 1 && weight <= 500;
    }
}
