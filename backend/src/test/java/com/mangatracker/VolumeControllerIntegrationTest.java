package com.mangatracker;

import com.jayway.jsonpath.JsonPath;
import com.mangatracker.repository.VolumeRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/*
        VolumeControllerIntegrationTest (Integration Tests)

        Tests end-to-end POST volume creation with MockMvc and rolled-back transactions
*/

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class VolumeControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private VolumeRepository volumeRepository;

    private long seriesId;

    // Seed a parent series before each test
    @BeforeEach
    void createSeries() throws Exception {
        String response = mockMvc.perform(post("/api/series")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"title\":\"Vagabond\",\"status\":\"READING\"}"))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getContentAsString();
        seriesId = ((Number) JsonPath.read(response, "$.id")).longValue();
    }

    // Verify valid POST request returns 201 Created and expected JSON fields
    @Test
    void addVolume_returns201() throws Exception {
        mockMvc.perform(post("/api/series/{id}/volumes", seriesId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"volumeNumber\":1,\"owned\":true,\"read\":false}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.volumeNumber").value(1))
                .andExpect(jsonPath("$.owned").value(true))
                .andExpect(jsonPath("$.seriesId").value(seriesId));
    }

    // Verify duplicate volume number in same series returns 409 Conflict
    @Test
    void addDuplicateVolume_returns409() throws Exception {
        String body = "{\"volumeNumber\":2,\"owned\":true,\"read\":false}";
        mockMvc.perform(post("/api/series/{id}/volumes", seriesId)
                        .contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isCreated());

        mockMvc.perform(post("/api/series/{id}/volumes", seriesId)
                        .contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isConflict());
    }

    // Verify @Min(1) validation triggers 400 Bad Request with field error
    @Test
    void addVolume_invalidNumber_returns400() throws Exception {
        mockMvc.perform(post("/api/series/{id}/volumes", seriesId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"volumeNumber\":0}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.volumeNumber").exists());
    }

    // Verify non-existent parent series returns 404 Not Found
    @Test
    void addVolume_unknownSeries_returns404() throws Exception {
        mockMvc.perform(post("/api/series/999999/volumes")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"volumeNumber\":1}"))
                .andExpect(status().isNotFound());
    }

}
