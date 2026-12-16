package router

import (
	"net/http"
	"time"

	"github.com/gin-contrib/cors"
	"github.com/gin-contrib/requestid"
	"github.com/gin-contrib/timeout"
	"github.com/gin-gonic/gin"
	"github.com/joddyhartono/teguh-jaya/internal/handler"
)

type Handlers struct {
	Product *handler.ProductHandler
	Category *handler.CategoryHandler
	Auth *handler.AuthHandler
}

func New(h Handlers) *gin.Engine {
	r := gin.Default()
	
	r.Use(cors.New(cors.Config{
		AllowOrigins: 		[]string{"http://localhost:5173"},
		AllowMethods: 		[]string{"GET", "POST", "PUT", "PATCH", "DELETE"},
		AllowHeaders: 		[]string{"*"},
		AllowCredentials: 	false,
	}))

	r.Use(requestid.New())
	r.Use(timeout.New(
		timeout.WithTimeout(30 * time.Second),
		timeout.WithResponse(func(c *gin.Context) {
			c.JSON(http.StatusGatewayTimeout, gin.H{"error": "request timeout"})
		}),
	))

	r.GET("/healthz", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{
			"status": "ok",
		})
	})

	api := r.Group("/api")
	{
		products := api.Group("/products")
		products.GET("", h.Product.List)
		products.GET("/:id", h.Product.GetByID)
		products.POST("", h.Product.Create)
		products.PUT("/:id", h.Product.Update)
		products.DELETE("/:id", h.Product.Delete)

		categories := api.Group("/categories")
		categories.GET("", h.Category.List)
		categories.GET("/:id", h.Category.GetByID)
		categories.POST("", h.Category.Create)
		categories.PUT("/:id", h.Category.Update)
		categories.DELETE("/:id", h.Category.Delete)
		
		auth := api.Group("/auth")
		auth.POST("/login", h.Auth.Login)
	}

	return r
}	