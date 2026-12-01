package com.example.vibe.presentation.rest;

import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerResponseContext;
import jakarta.ws.rs.container.ContainerResponseFilter;
import jakarta.ws.rs.ext.Provider;

/**
 * Allows the frontend (XAMPP, http://localhost) to access the REST service
 * (GlassFish, http://localhost:8080), which the browser would otherwise
 * block due to the same-origin policy.
 */
@Provider
public class CorsFilter implements ContainerResponseFilter {

    private static final String ALLOWED_ORIGIN = "http://localhost";

    @Override
    public void filter(ContainerRequestContext request, ContainerResponseContext response) {
        var headers = response.getHeaders();
        headers.add("Access-Control-Allow-Origin", ALLOWED_ORIGIN);
        headers.add("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
        headers.add("Access-Control-Allow-Headers", "Content-Type");
    }
}
