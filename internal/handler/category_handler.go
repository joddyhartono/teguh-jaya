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

type CategoryRepository interface {
	List(ctx context.Context) ([]model.Category, error)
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
		log.Printf("failed to delete category: %v", err)
		c.JSON(http.StatusInternalServerError, response.Fail{
			Error: "internal server error",
		})
		return
	}

	c.Status(http.StatusNoContent)
}