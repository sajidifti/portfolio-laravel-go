package skillgroups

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
	Name     string   `json:"name"`
	Items    []string `json:"items"`
	Position int64    `json:"position"`
}

func (f *Form) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Name, rule.Required, rule.Max(50)),
		rule.Field(&f.Items, rule.Required, rule.Max(30), rule.Each(rule.Required, rule.Max(50))),
		rule.Field(&f.Position, rule.Min(0)),
	)
}

func Index(r *web.Request) *web.Response {
	items, err := model.Query[models.SkillGroup]().OrderBy("position").OrderBy("id").Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Admin/Skills", inertia.Props{"items": items})
}

func Store(r *web.Request) *web.Response {
	form, err := r.Validate[Form]()
	if err != nil {
		return web.Fail(err)
	}

	var item models.SkillGroup
	fill(&item, form)

	if err := model.Create(r, &item); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", map[string]string{"type": "success", "message": "Skill group added."})

	return web.Back()
}

func Update(r *web.Request) *web.Response {
	item, err := model.FromRoute[models.SkillGroup](r, "skill_group")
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

	inertia.Flash(r, "toast", map[string]string{"type": "success", "message": "Skill group saved."})

	return web.Back()
}

func Destroy(r *web.Request) *web.Response {
	item, err := model.FromRoute[models.SkillGroup](r, "skill_group")
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Delete(r, &item); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", map[string]string{"type": "success", "message": "Skill group deleted."})

	return web.Back()
}

func fill(item *models.SkillGroup, form Form) {
	item.Name = form.Name
	item.Items = db.JSON[[]string]{V: form.Items}
	item.Position = form.Position
}
