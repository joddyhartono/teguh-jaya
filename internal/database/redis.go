package database

import (
	"context"

	"github.com/redis/go-redis/v9"
)

func NewRedis(addr string) (*redis.Client, error) {
	client := redis.NewClient(&redis.Options{
		Addr: addr,
		Password: "",
		DB: 0,
		Protocol: 2,
	})

	ctx := context.Background()
	err := client.Ping(ctx).Err()
	if err != nil {
		client.Close()
		return nil, err
	}

	return client, nil
}