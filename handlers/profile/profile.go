package profile

import (
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
)

type ProfileForm struct {
	Name     string  `json:"name"`
	Role     string  `json:"role"`
	Location string  `json:"location"`
	Email    string  `json:"email" transform:"lowercase"`
	Headline string  `json:"headline"`
	Intro    string  `json:"intro"`
	Now      string  `json:"now"`
	OpenTo   *string `json:"open_to"`
	Footer   *string `json:"footer"`
}

func (f *ProfileForm) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Name, rule.Required, rule.Max(255)),
		rule.Field(&f.Role, rule.Required, rule.Max(255)),
		rule.Field(&f.Location, rule.Required, rule.Max(255)),
		rule.Field(&f.Email, rule.Required, rule.Email, rule.Max(255)),
		rule.Field(&f.Headline, rule.Required, rule.Max(200)),
		rule.Field(&f.Intro, rule.Required, rule.Max(1000)),
		rule.Field(&f.Now, rule.Required, rule.Max(255)),
		rule.Field(&f.OpenTo, rule.Max(255)),
		rule.Field(&f.Footer, rule.Max(500)),
	)
}

func Edit(r *web.Request) *web.Response {
	profile, err := models.CurrentProfile(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Admin/Profile", inertia.Props{"profile": profile})
}

func Update(r *web.Request) *web.Response {
	form, err := r.Validate[ProfileForm]()
	if err != nil {
		return web.Fail(err)
	}

	profile, err := models.CurrentProfile(r)
	if err != nil {
		return web.Fail(err)
	}

	profile.Name, profile.Role, profile.Location, profile.Email = form.Name, form.Role, form.Location, form.Email
	profile.Headline, profile.Intro, profile.Now = form.Headline, form.Intro, form.Now
	profile.OpenTo, profile.Footer = form.OpenTo, form.Footer

	if profile.ID == 0 {
		err = model.Create(r, &profile)
	} else {
		err = model.Save(r, &profile)
	}
	if err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", map[string]string{"type": "success", "message": "Profile saved."})

	return web.Back()
}
