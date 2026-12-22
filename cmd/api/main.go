package main

import (
	"log"

	"github.com/joddyhartono/teguh-jaya/internal/config"
	"github.com/joddyhartono/teguh-jaya/internal/database"
	"github.com/joddyhartono/teguh-jaya/internal/handler"
	"github.com/joddyhartono/teguh-jaya/internal/repository"
	"github.com/joddyhartono/teguh-jaya/internal/router"
)

func main() {
	cfg, err := config.Load()
	if err != nil {
		log.Fatal(err)
	}

	db, err := database.New(cfg.DatabaseURL)
	if err != nil {
		log.Fatal(err)
	}
	defer db.Close()
	log.Println("database connected")

	rdb, err := database.NewRedis(cfg.RedisAddr)
	if err != nil {
		log.Fatal(err)
	}
	defer rdb.Close()
	log.Println("redis connected")

	productRepo := repository.NewProductRepository(db)
	productHandler := handler.NewProductHandler(productRepo)

	categoryRepo := repository.NewCategoryRepository(db, rdb)
	categoryHandler := handler.NewCategoryHandler(categoryRepo)
	
	userRepo := repository.NewUserRepository(db)
	authHandler := handler.NewAuthHandler(userRepo, cfg.JWTSecret)

	r := router.New(router.Handlers{
		Product: productHandler,
		Category: categoryHandler,
		Auth: authHandler,
	})

	log.Fatal(r.Run(":8080"))
}