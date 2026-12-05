package portfolio

import (
	"context"

	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

func Show(r *web.Request) *web.Response {
	profile, err := models.CurrentProfile(r)
	if err != nil {
		return web.Fail(err)
	}

	props := inertia.Props{"profile": profile}
	loads := map[string]func(context.Context) (any, error){
		"links":        ordered[models.Link],
		"experience":   ordered[models.Experience],
		"projects":     ordered[models.Project],
		"skills":       ordered[models.SkillGroup],
		"education":    ordered[models.Degree],
		"publications": ordered[models.Publication],
	}
	for name, load := range loads {
		if props[name], err = load(r); err != nil {
			return web.Fail(err)
		}
	}

	return inertia.Render("Portfolio", props)
}

func ordered[T any](ctx context.Context) (any, error) {
	return model.Query[T]().OrderBy("position").OrderBy("id").Get(ctx)
}
