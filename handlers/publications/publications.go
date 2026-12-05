package publications

import (
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
)

type Form struct {
	Title    string  `json:"title"`
	Venue    string  `json:"venue"`
	URL      *string `json:"url"`
	Position int64   `json:"position"`
}

func (f *Form) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Title, rule.Required, rule.Max(500)),
		rule.Field(&f.Venue, rule.Required, rule.Max(255)),
		rule.Field(&f.URL, rule.URL, rule.Max(255)),
		rule.Field(&f.Position, rule.Min(0)),
	)
}

func Index(r *web.Request) *web.Response {
	items, err := model.Query[models.Publication]().OrderBy("position").OrderBy("id").Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Admin/Publications", inertia.Props{"items": items})
}

func Store(r *web.Request) *web.Response {
	form, err := r.Validate[Form]()
	if err != nil {
		return web.Fail(err)
	}

	var item models.Publication
	fill(&item, form)

	if err := model.Create(r, &item); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", map[string]string{"type": "success", "message": "Publication added."})

	return web.Back()
}

func Update(r *web.Request) *web.Response {
	item, err := model.FromRoute[models.Publication](r, "publication")
	if err != nil {
		return web.Fail(err)
	}

	form, err := r.Validate[Form]()
	if err != nil {
		return web.Fail(err)
	}

	fill(&item, form)

	if err := model.Save(r, &item); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", map[string]string{"type": "success", "message": "Publication saved."})

	return web.Back()
}

func Destroy(r *web.Request) *web.Response {
	item, err := model.FromRoute[models.Publication](r, "publication")
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Delete(r, &item); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", map[string]string{"type": "success", "message": "Publication deleted."})

	return web.Back()
}

func fill(item *models.Publication, form Form) {
	item.Title = form.Title
	item.Venue = form.Venue
	item.URL = form.URL
	item.Position = form.Position
}
