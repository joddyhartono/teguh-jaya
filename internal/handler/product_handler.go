package handler

import (
	"context"
	"errors"
	"log"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/google/uuid"
	"github.com/joddyhartono/teguh-jaya/internal/model"
	"github.com/joddyhartono/teguh-jaya/internal/response"
)

type ProductRepository interface {
	List(ctx context.Context) ([]model.Product, error)
	GetByID(ctx context.Context, id uuid.UUID) (*model.Product, error)
	Create(ctx context.Context, request CreateProductRequest) (*model.Product, error)
	Update(ctx context.Context, id uuid.UUID, request UpdateProductRequest) (*model.Product, error)
	Delete(ctx context.Context, id uuid.UUID) (error)
}

type ProductHandler struct {
	repo ProductRepository
}

func NewProductHandler(repo ProductRepository) *ProductHandler {
	return &ProductHandler{
		repo: repo,
	}
}

func (h *ProductHandler) List(c *gin.Context) {
	products, err := h.repo.List(c.Request.Context())
	if err != nil {
		c.JSON(http.StatusInternalServerError, response.Fail{
			Error: "internal server error",
		})
		log.Printf("failed to list products: %v", err)
		return
	}

	res := make([]productListResponse, 0)
	for _, product := range products {
		res = append(res, toProductListResponse(product))
	}
	c.JSON(http.StatusOK, res)
}

func (h *ProductHandler) GetByID(c *gin.Context) {
	id, err := uuid.Parse(c.Param("id"))
	if err != nil {
		c.JSON(http.StatusBadRequest, response.Fail{
			Error: "invalid id",
		})
		return
	}
	product, err := h.repo.GetByID(c.Request.Context(), id)
	if err != nil {
		log.Printf("failed to get product: %v", err)
		c.JSON(http.StatusInternalServerError, response.Fail{
			Error: "internal server error",
		})
		return
	}
	c.JSON(http.StatusOK, toProductDetailResponse(*product))
}

func (h *ProductHandler) Create(c *gin.Context) {
	var request CreateProductRequest
	err := c.ShouldBindJSON(&request)
	if err != nil {
		c.JSON(http.StatusBadRequest, response.Fail{
			Error: "invalid request body",
		})
		return
	}

	created, err := h.repo.Create(c.Request.Context(), request)
	if err != nil {
		log.Printf("failed to create product: %v", err)
		c.JSON(http.StatusInternalServerError, response.Fail{
			Error: "internal server error",
		})
		return
	}

	c.JSON(http.StatusCreated, created)
}

func (h *ProductHandler) Update(c *gin.Context) {
	id, err := uuid.Parse(c.Param("id"))
	if err != nil {
		c.JSON(http.StatusNotFound, response.Fail{
			Error: "product not found",
		})
		return
	}

	var request UpdateProductRequest
	err = c.ShouldBindJSON(&request)
	if err != nil {
		c.JSON(http.StatusBadRequest, response.Fail{
			Error: "invalid request body",
		})
		return
	}

	updated, err := h.repo.Update(c.Request.Context(), id, request)
	if err != nil {
		c.JSON(http.StatusInternalServerError, response.Fail{
			Error: "internal server error",
		})
		return
	}

	c.JSON(http.StatusOK, updated)
}

func (h *ProductHandler) Delete(c *gin.Context) {
	id, err := uuid.Parse(c.Param("id"))
	if err != nil {
		c.JSON(http.StatusBadRequest, response.Fail{
			Error: "invalid id",
		})
		return
	}

	err = h.repo.Delete(c.Request.Context(), id)
	if err != nil {
		if errors.Is(err, model.ErrNotFound) {
			c.JSON(http.StatusNotFound, response.Fail{
				Error: "product not found",
			})
			return
		}
		log.Printf("failed to delete product: %v", err)
		c.JSON(http.StatusInternalServerError, response.Fail{
			Error: "internal server error",
		})
		return
	}

	c.Status(http.StatusNoContent)
}