package handler

import (
	"context"
	"errors"
	"log"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/joddyhartono/teguh-jaya/internal/model"
	"github.com/joddyhartono/teguh-jaya/internal/response"
	"golang.org/x/crypto/bcrypt"
)

type UserRepository interface {
	GetByUsername(ctx context.Context, username string) (*model.User, error)
}

type AuthHandler struct {
	repo 		UserRepository
	jwtSecret 	string
}

func NewAuthHandler(repo UserRepository, jwtSecret string) *AuthHandler {
	return &AuthHandler{
		repo: repo,
		jwtSecret: jwtSecret,
	}
}

func (h *AuthHandler) Login(c *gin.Context) {
	var request loginRequest
	err := c.ShouldBindJSON(&request)
	if err != nil {
		c.JSON(http.StatusBadRequest, response.Fail{
			Error: "invalid request body",
		})
		return
	}

	if request.Username == "" || request.Password == "" {
		c.JSON(http.StatusBadRequest, response.Fail{
			Error: "username and password are required",
		})
		return
	}

	user, err := h.repo.GetByUsername(c.Request.Context(), request.Username)
	if err != nil {
		if errors.Is(err, model.ErrNotFound) {
			c.JSON(http.StatusUnauthorized, response.Fail{
				Error: "invalid credentials",
			})
			return
		}
		log.Printf("failed to get user: %v", err)
		c.JSON(http.StatusInternalServerError, response.Fail{
			Error: "internal server error",
		})
		return
	}

	err = bcrypt.CompareHashAndPassword([]byte(user.PasswordHash), []byte(request.Password))
	if err != nil {
		c.JSON(http.StatusUnauthorized, response.Fail{
			Error: "invalid credentials",
		})
		return
	}

	token, err := Generate(user.ID, h.jwtSecret)
	if err != nil {
		log.Printf("failed to generate token: %v", err)
		c.JSON(http.StatusInternalServerError, response.Fail{
			Error: "internal server error",
		})
		return
	}

	c.JSON(http.StatusOK, loginResponse{Token: token})
}