package handler

import (
	"github.com/google/uuid"
	"github.com/joddyhartono/teguh-jaya/internal/model"
)

type categoryListResponse struct {
	ID			uuid.UUID	`json:"id"`
	Name		string		`json:"name"`
	Description	string		`json:"description"`
	Image		string		`json:"image"`
}

type CreateCategoryRequest struct {
	Name		string		`json:"name" binding:"required"`
	Description	string		`json:"description" binding:"required"`
	Image		string		`json:"image" binding:"required"`  
}

type UpdateCategoryRequest struct {
	Name		string		`json:"name" binding:"required"`
	Description	string		`json:"description" binding:"required"`
	Image		string		`json:"image" binding:"required"`
}

func toCategoryListResponse(category model.Category) categoryListResponse {
	return categoryListResponse{
		ID: category.ID,
		Name: category.Name,
		Description: category.Description,
		Image: category.Image,
	}
}