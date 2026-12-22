package repository

import (
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"log"
	"time"

	"github.com/google/uuid"
	"github.com/joddyhartono/teguh-jaya/internal/handler"
	"github.com/joddyhartono/teguh-jaya/internal/model"
	"github.com/redis/go-redis/v9"
)

const (
	categoriesKey = "tj:categories:list"
	categoriesTTL = 10 * time.Minute
)

type CategoryRepository struct {
	db *sql.DB
	rdb *redis.Client
}

func NewCategoryRepository(db *sql.DB, rdb *redis.Client) *CategoryRepository {
	return &CategoryRepository{db: db, rdb: rdb}
}

func (r *CategoryRepository) List(ctx context.Context) ([]model.Category, error) {
	cached, err := r.rdb.Get(ctx, categoriesKey).Result()
	if err != nil && !errors.Is(err, redis.Nil) {
        log.Println("an error occurred while geting from redis: ", err)
    } else if err == nil {
        var fromCache []model.Category
        err := json.Unmarshal([]byte(cached), &fromCache)
        if err != nil {
            log.Println("an error occurred while unmarshaling: ", err)
        } else {
            return fromCache, nil
        }
    }
	
	query := `
		SELECT
			id,
			name,
			description,
			image
		FROM categories
		WHERE row_column = 0
	`

	categories := make([]model.Category, 0)
	
	rows, err := r.db.QueryContext(ctx, query)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	for rows.Next() {
		var category model.Category
		err = rows.Scan(&category.ID, &category.Name, &category.Description, &category.Image)
		if err != nil {
			return nil, err
		}
		categories = append(categories, category)
	}

	data, err := json.Marshal(categories)
	if err != nil {
		log.Println("an error occurred while marshaling: ", err)
	} else {
		err = r.rdb.Set(ctx, categoriesKey, data, categoriesTTL).Err()
		if err != nil {
			log.Println("an error occurred while setting a key-value for redis: ", err)
		}
	}

	return categories, rows.Err()
}

func (r *CategoryRepository) GetByID(ctx context.Context, id uuid.UUID) (*model.Category, error) {
	query := `
		SELECT
			id,
			name,
			description,
			image
		FROM categories
		WHERE row_column = 0 AND id = $1
	`

	var category model.Category
	err := r.db.QueryRowContext(ctx, query, id).Scan(
		&category.ID,
		&category.Name,
		&category.Description,
		&category.Image,
	)

	if errors.Is(err, model.ErrNotFound) {
		return nil, model.ErrNotFound
	}
	if err != nil {
		return nil, err
	}

	return &category, nil
}

func (r *CategoryRepository) Create(ctx context.Context, request handler.CreateCategoryRequest) (*model.Category, error) {
	query := `
		INSERT INTO categories (name, description, image)
		VALUES ($1, $2, $3)
		RETURNING id, name, description, image
	`

	var category model.Category
	err := r.db.QueryRowContext(ctx, query, 
		request.Name,
		request.Description,
		request.Image,
	).Scan(
		&category.ID,
		&category.Name,
		&category.Description,
		&category.Image,
	)
	if err != nil {
		return nil, err
	}

	return &category, nil
}

func (r *CategoryRepository) Update(ctx context.Context, id uuid.UUID, request handler.UpdateCategoryRequest) (*model.Category, error) {
	query := `
		UPDATE categories
		SET name = $2, 
			description = $3, 
			image = $4
		WHERE id = $1
		RETURNING id, name, description, image
	`

	var category model.Category
	err := r.db.QueryRowContext(ctx, query,
		id,
		request.Name,
		request.Description,
		request.Image,
	).Scan(
		&category.ID,
		&category.Name,
		&category.Description,
		&category.Image,
	)
	if err != nil {
		return nil, err
	}

	return &category, nil
}

func (r *CategoryRepository) Delete(ctx context.Context, id uuid.UUID) error {
	query := `
		UPDATE categories
		SET row_column = 1
		WHERE row_column = 0 AND id = $1
	`

	res, err := r.db.ExecContext(ctx, query, id)

	if err != nil {
		return err
	}
	
	affected, err := res.RowsAffected()
	if err != nil {
		return err
	}

	if affected == 0 {
		return model.ErrNotFound
	}

	return nil
}