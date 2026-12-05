package experiences

import (
	"go.laravel.com/db"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
)

type Form struct {
	Company  string   `json:"company"`
	Role     string   `json:"role"`
	Note     *string  `json:"note"`
	Period   string   `json:"period"`
	Points   []string `json:"points"`
	Tech     []string `json:"tech"`
	Position int64    `json:"position"`
}

func (f *Form) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Company, rule.Required, rule.Max(255)),
		rule.Field(&f.Role, rule.Required, rule.Max(255)),
		rule.Field(&f.Note, rule.Max(255)),
		rule.Field(&f.Period, rule.Required, rule.Max(100)),
		rule.Field(&f.Points, rule.Max(12), rule.Each(rule.Required, rule.Max(500))),
		rule.Field(&f.Tech, rule.Max(20), rule.Each(rule.Required, rule.Max(50))),
		rule.Field(&f.Position, rule.Min(0)),
	)
}

func Index(r *web.Request) *web.Response {
	items, err := model.Query[models.Experience]().OrderBy("position").OrderBy("id").Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Admin/Experiences", inertia.Props{"items": items})
}

func Store(r *web.Request) *web.Response {
	form, err := r.Validate[Form]()
	if err != nil {
		return web.Fail(err)
	}

	var item models.Experience
	fill(&item, form)

	if err := model.Create(r, &item); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", map[string]string{"type": "success", "message": "Role added."})

	return web.Back()
}

func Update(r *web.Request) *web.Response {
	item, err := model.FromRoute[models.Experience](r, "experience")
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

	inertia.Flash(r, "toast", map[string]string{"type": "success", "message": "Role saved."})

	return web.Back()
}

func Destroy(r *web.Request) *web.Response {
	item, err := model.FromRoute[models.Experience](r, "experience")
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Delete(r, &item); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", map[string]string{"type": "success", "message": "Role deleted."})

	return web.Back()
}

func fill(item *models.Experience, form Form) {
	item.Company = form.Company
	item.Role = form.Role
	item.Note = form.Note
	item.Period = form.Period
	item.Points = db.JSON[[]string]{V: form.Points}
	item.Tech = db.JSON[[]string]{V: form.Tech}
	item.Position = form.Position
}
