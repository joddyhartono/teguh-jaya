package handler

import (
	"github.com/google/uuid"
	"github.com/joddyhartono/teguh-jaya/internal/model"
)

type productListResponse struct {
	ID			uuid.UUID	`json:"id"`
	CategoryID	uuid.UUID	`json:"categoryId"`
	Name		string		`json:"name"`
	Image		string		`json:"image"`
}

type productDetailResponse struct {
	ID			uuid.UUID	`json:"id"`
	CategoryID	uuid.UUID	`json:"categoryId"`
	Name		string		`json:"name"`
	Description	string		`json:"description"`
	Image		string		`json:"image"`
}

type CreateProductRequest struct {
	CategoryID	uuid.UUID	`json:"categoryId" binding:"required"`
	Name		string		`json:"name" binding:"required"`
	Description	string		`json:"description" binding:"required"`
	Image		string		`json:"image" binding:"required"`
}

type UpdateProductRequest struct {
	CategoryID	uuid.UUID	`json:"categoryId" binding:"required"`
	Name		string		`json:"name" binding:"required"`
	Description	string		`json:"description" binding:"required"`
	Image		string		`json:"image" binding:"required"`
}

func toProductListResponse(product model.Product) productListResponse {
	return productListResponse{
		ID: product.ID,
		CategoryID: product.CategoryID,
		Name: product.Name,
		Image: product.Image,
	}
}

func toProductDetailResponse(product model.Product) productDetailResponse {
	return productDetailResponse{
		ID: product.ID,
		CategoryID: product.CategoryID,
		Name: product.Name,
		Description: product.Description,
		Image: product.Image,
	}
}