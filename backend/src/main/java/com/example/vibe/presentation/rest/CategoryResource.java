package com.example.vibe.presentation.rest;

import com.example.vibe.presentation.dto.CategoryData;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;

import java.util.ArrayList;
import java.util.List;

@Path("/categories")
@Produces(MediaType.APPLICATION_JSON)
public class CategoryResource {
    private final static List<CategoryData> categories;
    private static Long nextId;

    static {
        nextId = 1L;
        categories = new ArrayList<>();
        categories.add(new CategoryData(nextId++, "underweight", "very severely", null, 15.0));
        categories.add(new CategoryData(nextId++, "underweight", "severely", 15.0, 16.0));
        categories.add(new CategoryData(nextId++, "underweight", "moderately", 16.0, 17.0));
        categories.add(new CategoryData(nextId++, "underweight", "slightly", 17.0, 18.5));
        categories.add(new CategoryData(nextId++, "normal", null, 18.5, 25.0));
        categories.add(new CategoryData(nextId++, "overweight", null, 25.0, 30.0));
        categories.add(new CategoryData(nextId++, "obese", "moderately (class I)", 30.0, 35.0));
        categories.add(new CategoryData(nextId++, "obese", "severely (class II)", 35.0, 40.0));
        categories.add(new CategoryData(nextId++, "obese", "very severely (class III)", 40.0, null));
    }

    @GET
    public Response getAllCategories() {
        return Response.ok(categories).build();
    }
}
