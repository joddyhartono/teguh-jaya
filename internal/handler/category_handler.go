package handler

import (
	"context"
	"errors"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/google/uuid"
	"github.com/joddyhartono/teguh-jaya/internal/model"
	"github.com/joddyhartono/teguh-jaya/internal/response"
)

type CategoryRepository interface {
	List(ctx context.Context) ([]model.Category, error)
	GetByID(ctx context.Context, id uuid.UUID) (*model.Category, error)
	Create(ctx context.Context, request CreateCategoryRequest) (*model.Category, error)
	Update(ctx context.Context, id uuid.UUID, request UpdateCategoryRequest) (*model.Category, error)
	Delete(ctx context.Context, id uuid.UUID) (error)
}

type CategoryHandler struct {
	repo CategoryRepository
}

func NewCategoryHandler(repo CategoryRepository) (*CategoryHandler) {
	return &CategoryHandler{
		repo: repo,
	}
}

func (h *CategoryHandler) List(c *gin.Context) {
	categories, err := h.repo.List(c.Request.Context())
	if err != nil {
		c.JSON(http.StatusInternalServerError, response.Fail{
			Error: "internal server error",
		})
		return
	}

	res := make([]categoryListResponse, 0)
	for _, category := range categories {
		res = append(res, toCategoryListResponse(category))
	}
	c.JSON(http.StatusOK, res)
}

func (h *CategoryHandler) GetByID(c *gin.Context) {
	id, err := uuid.Parse(c.Param("id"))
	if err != nil {
		c.JSON(http.StatusBadRequest, response.Fail{
			Error: "invalid id",
		})
		return
	}

	category, err := h.repo.GetByID(c.Request.Context(), id)
	if err != nil {
		if errors.Is(err, model.ErrNotFound) {
			c.JSON(http.StatusNotFound, response.Fail{
				Error: "category not found",
			})
			return
		}
		c.JSON(http.StatusInternalServerError, response.Fail{
			Error: "internal server error",
		})
		return
	}

	c.JSON(http.StatusOK, category)
}

func (h *CategoryHandler) Create(c *gin.Context) {
	var request CreateCategoryRequest
	err := c.ShouldBindJSON(&request)
	if err != nil {
		c.JSON(http.StatusBadRequest, response.Fail{
			Error: "invalid request body",
		})
		return
	}
	
	created, err := h.repo.Create(c.Request.Context(), request)
	if err != nil {
		c.JSON(http.StatusInternalServerError, response.Fail{
			Error: "internal server error",
		})
		return
	}

	c.JSON(http.StatusCreated, toCategoryListResponse((*created)))
}

func (h *CategoryHandler) Update(c *gin.Context) {
	id, err := uuid.Parse(c.Param("id"))
	if err != nil {
		c.JSON(http.StatusNotFound, response.Fail{
			Error: "product not found",
		})
		return
	}

	var request UpdateCategoryRequest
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

	c.JSON(http.StatusOK, toCategoryListResponse(*updated))
}

func (h *CategoryHandler) Delete(c *gin.Context) {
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
				Error: "category not found",
			})
			return
		}
		c.JSON(http.StatusInternalServerError, response.Fail{
			Error: "internal server error",
		})
		return
	}

	c.Status(http.StatusNoContent)
}