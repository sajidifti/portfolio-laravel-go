package degrees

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
	School   string  `json:"school"`
	Period   string  `json:"period"`
	Grade    *string `json:"grade"`
	Position int64   `json:"position"`
}

func (f *Form) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Title, rule.Required, rule.Max(255)),
		rule.Field(&f.School, rule.Required, rule.Max(255)),
		rule.Field(&f.Period, rule.Required, rule.Max(100)),
		rule.Field(&f.Grade, rule.Max(100)),
		rule.Field(&f.Position, rule.Min(0)),
	)
}

func Index(r *web.Request) *web.Response {
	items, err := model.Query[models.Degree]().OrderBy("position").OrderBy("id").Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Admin/Education", inertia.Props{"items": items})
}

func Store(r *web.Request) *web.Response {
	form, err := r.Validate[Form]()
	if err != nil {
		return web.Fail(err)
	}

	var item models.Degree
	fill(&item, form)

	if err := model.Create(r, &item); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", map[string]string{"type": "success", "message": "Degree added."})

	return web.Back()
}

func Update(r *web.Request) *web.Response {
	item, err := model.FromRoute[models.Degree](r, "degree")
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

	inertia.Flash(r, "toast", map[string]string{"type": "success", "message": "Degree saved."})

	return web.Back()
}

func Destroy(r *web.Request) *web.Response {
	item, err := model.FromRoute[models.Degree](r, "degree")
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Delete(r, &item); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", map[string]string{"type": "success", "message": "Degree deleted."})

	return web.Back()
}

func fill(item *models.Degree, form Form) {
	item.Title = form.Title
	item.School = form.School
	item.Period = form.Period
	item.Grade = form.Grade
	item.Position = form.Position
}
