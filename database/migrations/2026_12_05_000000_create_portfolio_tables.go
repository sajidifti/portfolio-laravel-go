package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createPortfolioTables(ctx context.Context) error {
	tables := map[string]func(table *schema.Blueprint){
		"profiles": func(table *schema.Blueprint) {
			table.String("name")
			table.String("role")
			table.String("location")
			table.String("email")
			table.Text("headline")
			table.Text("intro")
			table.String("now")
			table.String("open_to").Nullable()
			table.Text("footer").Nullable()
		},
		"links": func(table *schema.Blueprint) {
			table.String("label")
			table.String("url")
			table.Integer("position").Default(0)
		},
		"experiences": func(table *schema.Blueprint) {
			table.String("company")
			table.String("role")
			table.String("note").Nullable()
			table.String("period")
			table.JSON("points")
			table.JSON("tech")
			table.Integer("position").Default(0)
		},
		"projects": func(table *schema.Blueprint) {
			table.String("title")
			table.Text("description")
			table.String("url").Nullable()
			table.JSON("tech")
			table.Integer("position").Default(0)
		},
		"skill_groups": func(table *schema.Blueprint) {
			table.String("name")
			table.JSON("items")
			table.Integer("position").Default(0)
		},
		"degrees": func(table *schema.Blueprint) {
			table.String("title")
			table.String("school")
			table.String("period")
			table.String("grade").Nullable()
			table.Integer("position").Default(0)
		},
		"publications": func(table *schema.Blueprint) {
			table.Text("title")
			table.String("venue")
			table.String("url").Nullable()
			table.Integer("position").Default(0)
		},
	}

	for name, columns := range tables {
		err := schema.Create(ctx, name, func(table *schema.Blueprint) {
			table.ID()
			columns(table)
			table.Timestamps()
		})
		if err != nil {
			return err
		}
	}

	return nil
}
