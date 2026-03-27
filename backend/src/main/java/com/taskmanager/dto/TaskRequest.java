package com.taskmanager.dto;

import com.taskmanager.entity.Task.Status;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class TaskRequest {
    @NotBlank
    private String title;
    private String description;
    private Status status;
    private Long assignedToId;
}
