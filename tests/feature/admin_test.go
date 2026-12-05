package feature_test

import (
	"net/url"
	"testing"

	"go.laravel.com/db"
	"go.laravel.com/model"

	"app/database/factories"
	"app/models"
	"app/tests"
)

func TestGuestsAreSentToLoginFromTheAdmin(t *testing.T) {
	client := tests.New(t)

	client.Get("/admin/experiences").AssertRedirect("/login")
	client.Get("/admin/profile/edit").AssertRedirect("/login")
}

func TestAdminsCanLogIn(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.Post("/login", url.Values{"email": {user.Email}, "password": {"password"}, "remember": {"1"}}).
		AssertRedirect("/admin").
		AssertInertia("Admin/Profile")
}

func TestWrongPasswordsAreRejected(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.From("/login").
		Post("/login", url.Values{"email": {user.Email}, "password": {"wrong"}}).
		AssertRedirectBackWithErrors("email")
}

func TestAdminsCanAddAnExperience(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.ActingAs(&user).From("/admin/experiences").
		PostJSON("/admin/experiences", map[string]any{
			"company":  "Banglalink",
			"role":     "Software Engineer",
			"note":     nil,
			"period":   "Jan 2026 — Present",
			"points":   []string{"Built a monitoring platform."},
			"tech":     []string{"Go", "Laravel"},
			"position": 1,
		}).
		AssertRedirect("/admin/experiences")

	experience, err := model.Query[models.Experience]().WhereEq("company", "Banglalink").First(client.Context())
	if err != nil {
		t.Fatal(err)
	}
	if got := experience.Tech.V; len(got) != 2 || got[0] != "Go" {
		t.Errorf("tech = %v, want [Go Laravel]", got)
	}
}

func TestExperiencesNeedACompany(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.ActingAs(&user).
		PostJSON("/admin/experiences", map[string]any{"role": "Engineer", "period": "2024", "position": 1}).
		AssertUnprocessable().
		AssertInvalid("company")
}

func TestAdminsCanUpdateAndDeleteALink(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)
	link := client.Create(factories.Link)

	client.ActingAs(&user).From("/admin/links").
		PutJSON("/admin/links/"+itoa(link.ID), map[string]any{"label": "Mastodon", "url": "https://example.social/@me", "position": 3}).
		AssertRedirect("/admin/links")

	client.AssertDatabaseHas("links", db.Values{"id": link.ID, "label": "Mastodon", "position": 3})

	client.ActingAs(&user).From("/admin/links").
		DeleteJSON("/admin/links/"+itoa(link.ID), nil).
		AssertRedirect("/admin/links")

	client.AssertDatabaseMissing("links", db.Values{"id": link.ID})
}

func TestAdminsCanSaveTheProfile(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.ActingAs(&user).From("/admin/profile/edit").
		PutJSON("/admin/profile", map[string]any{
			"name": "Sajid", "role": "Engineer", "location": "Dhaka", "email": "Me@Example.com",
			"headline": "Hello.", "intro": "Intro.", "now": "Banglalink", "open_to": nil, "footer": nil,
		}).
		AssertRedirect("/admin/profile/edit")

	client.AssertDatabaseHas("profiles", db.Values{"name": "Sajid", "email": "me@example.com", "open_to": nil})
}
