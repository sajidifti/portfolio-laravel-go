package routes

import (
	"net/http"

	"go.laravel.com/auth"
	"go.laravel.com/config"
	"go.laravel.com/head"
	"go.laravel.com/routing"
	"go.laravel.com/web"

	"app/handlers/dashboard"
	"app/handlers/degrees"
	"app/handlers/experiences"
	"app/handlers/links"
	"app/handlers/portfolio"
	"app/handlers/profile"
	"app/handlers/projects"
	"app/handlers/publications"
	"app/handlers/sessions"
	"app/handlers/skillgroups"
)

func Web(route *routing.Router, cfg *config.Config) {
	route.Get("/", portfolio.Show)

	route.Middleware(auth.RedirectIfAuthenticated{}).Group(func(route *routing.Router) {
		route.Get("/login", sessions.Create).Name("login")
		route.Post("/login", sessions.Store)
	})

	admin := route.Prefix("/admin").Middleware(auth.Authenticate{}).WithHead(head.Head{Robots: "noindex, nofollow"})

	admin.Get("/", dashboard.Show).Name("dashboard")
	admin.Post("/logout", sessions.Destroy).Name("logout")
	admin.Singleton("profile", routing.Singleton{Edit: profile.Edit, Update: profile.Update})
	admin.Resource("links", routing.Resource{Index: links.Index, Store: links.Store, Update: links.Update, Destroy: links.Destroy})
	admin.Resource("experiences", routing.Resource{Index: experiences.Index, Store: experiences.Store, Update: experiences.Update, Destroy: experiences.Destroy})
	admin.Resource("projects", routing.Resource{Index: projects.Index, Store: projects.Store, Update: projects.Update, Destroy: projects.Destroy})
	admin.Resource("skill-groups", routing.Resource{Index: skillgroups.Index, Store: skillgroups.Store, Update: skillgroups.Update, Destroy: skillgroups.Destroy})
	admin.Resource("degrees", routing.Resource{Index: degrees.Index, Store: degrees.Store, Update: degrees.Update, Destroy: degrees.Destroy})
	admin.Resource("publications", routing.Resource{Index: publications.Index, Store: publications.Store, Update: publications.Update, Destroy: publications.Destroy})

	route.Fallback(func(*web.Request) *web.Response {
		return web.Abort(http.StatusNotFound)
	})
}
