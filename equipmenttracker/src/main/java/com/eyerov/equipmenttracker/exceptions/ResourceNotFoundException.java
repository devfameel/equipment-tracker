package com.eyerov.equipmenttracker.exceptions;

public class ResourceNotFoundException extends  RuntimeException{
    public ResourceNotFoundException(String message){

        super(message);
    }
}
