package commands

import (
	"context"
	"strings"

	"go.laravel.com/console"
	"go.laravel.com/hash"
	"go.laravel.com/model"

	"app/models"
)

// CreateAdmin creates an account that can sign in to the admin panel.
type CreateAdmin struct{}

func (*CreateAdmin) Name() string        { return "admin:create" }
func (*CreateAdmin) Description() string { return "Create an admin account" }

func (*CreateAdmin) Run(ctx context.Context, c *console.Console) error {
	name, err := c.Ask(ctx, "Name", console.Required())
	if err != nil {
		return err
	}

	email, err := c.Ask(ctx, "Email address", console.Required())
	if err != nil {
		return err
	}

	password, err := c.Secret(ctx, "Password", console.Required())
	if err != nil {
		return err
	}

	hashed, err := hash.Make(ctx, password)
	if err != nil {
		return err
	}

	user := models.User{Name: name, Email: strings.ToLower(email), Password: hashed}
	if err := model.Create(ctx, &user); err != nil {
		return err
	}

	c.Success("Admin created. Sign in at /login.")

	return nil
}
