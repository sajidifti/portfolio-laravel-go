package seeders

import (
	"context"

	laravel "go.laravel.com"
	"go.laravel.com/db"
	"go.laravel.com/model"

	"app/models"
)

var All = []laravel.Seeder{
	{Name: "portfolio", Run: portfolio},
}

func portfolio(ctx context.Context) error {
	profile := models.Profile{
		Name:     "Sajid Anam Ifti",
		Role:     "Back-end Engineer",
		Location: "Dhaka, Bangladesh",
		Email:    "info@sajidifti.com",
		Headline: "I build the back end that keeps answering when things break.",
		Intro:    "Back-end engineer in Dhaka. Mostly Laravel, plus Go, Node and Python. I make APIs, SSO, payment integrations, and the monitoring that tells you when any of them goes down.",
		Now:      "Software Engineer at Banglalink",
		OpenTo:   new("Back-end roles and freelance work"),
		Footer:   new("Served by Laravel for Go. The diagram up top is the monitoring platform I build at Banglalink."),
	}
	if err := model.Create(ctx, &profile); err != nil {
		return err
	}

	seeds := []func() error{
		func() error {
			return createAll(ctx, []models.Link{
				{Label: "GitHub", URL: "https://github.com/sajidifti", Position: 1},
				{Label: "LinkedIn", URL: "https://linkedin.com/in/sajidifti", Position: 2},
			})
		},
		func() error {
			return createAll(ctx, []models.Experience{
				{
					Company: "Banglalink Digital Communications", Role: "Software Engineer", Note: new("via Frontdesk Bangladesh"),
					Period: "Jan 2026 — Present", Position: 1,
					Points: list(
						"Built an application monitoring platform for Laravel apps: a Laravel + Inertia + React server, a client package, and a host health-reporting agent in Go.",
						"Develop internal apps end to end — agent portals, insurance claim management, tower electricity bill management.",
						"Maintain backward-compatible internal Laravel packages reused across Banglalink applications.",
						"Implemented Microsoft SAML single sign-on across internal systems, and upgrade legacy Laravel apps to current versions.",
					),
					Tech: list("Laravel", "Inertia", "React", "Go", "SAML", "Docker"),
				},
				{
					Company: "Nextgen Innovation", Role: "Jr. Software Engineer", Period: "Sep 2024 — Dec 2025", Position: 2,
					Points: list(
						"Primary developer of a Laboratory Information Management System for CDIL (DLS) and PRTC (CVASU).",
						"Built QC inspection & reporting for PRAN-RFL’s LQMS, and the E-Health Certification module for the Department of Fisheries with Sonali Pay integration.",
						"RESTful APIs for a project management app used by SFS (bti); contributed to NBR’s Export-Import Hub.",
						"Built an SMS marketing portal and a reusable PDF generation engine.",
					),
					Tech: list("Laravel", "MySQL", "Vue.js", "REST"),
				},
				{
					Company: "Instasure (DNS Group)", Role: "Jr. Programmer", Period: "Mar 2024 — Aug 2024", Position: 3,
					Points: list(
						"Full-stack insurance portal and claim management for e-commerce insurance products, with bKash, Nagad and AmarPay integrations.",
						"Automated email reporting for the International Mobile Recharge Platform; helped maintain production servers.",
					),
					Tech: list("Laravel", "Livewire", "FastAPI", "Django"),
				},
			})
		},
		func() error {
			return createAll(ctx, []models.Project{
				{
					Title: "Laravel Command Center", Position: 1, URL: new("https://packagist.org/packages/sajidifti/laravel-command-center"),
					Description: "A database-independent Laravel package for shared hosting that keeps working when the DB is down. Streams Artisan output live over Server-Sent Events.",
					Tech:        list("PHP", "Laravel", "SSE"),
				},
				{
					Title: "SupplierHaat", Position: 2, URL: new("https://supplierhaat.com"),
					Description: "A B2B marketplace connecting suppliers and manufacturers. Laravel back end and APIs with a Next.js front end — live with its first suppliers.",
					Tech:        list("Laravel", "Next.js", "REST"),
				},
				{
					Title: "PDF Generation Service", Position: 3, URL: new("https://github.com/sajidifti/pdf-engine-docker-express"),
					Description: "High-volume PDF generation: an Express API backed by a pool of headless Chrome workers via Puppeteer Cluster, shipped with Docker.",
					Tech:        list("Node.js", "Puppeteer", "Docker"),
				},
				{
					Title: "Overseas Recruitment Platform", Position: 4, URL: new("https://labourasia.com"),
					Description: "Labour Asia’s live recruitment platform with candidate, employer and admin portals, a CMS and end-to-end process management.",
					Tech:        list("Laravel", "Livewire", "Bootstrap"),
				},
				{
					Title: "Sign Language Recognition", Position: 5, URL: new("https://sajidifti.com/wlslt"),
					Description: "Capstone: a Django web app and Android WebView serving I3D models that recognize ASL words and translate them to English.",
					Tech:        list("Django", "PyTorch", "OpenCV"),
				},
			})
		},
		func() error {
			return createAll(ctx, []models.SkillGroup{
				{Name: "Languages", Position: 1, Items: list("PHP", "Go", "Python", "JavaScript", "SQL")},
				{Name: "Backend", Position: 2, Items: list("Laravel", "Django", "FastAPI", "Express", "Gin")},
				{Name: "Data", Position: 3, Items: list("PostgreSQL", "MySQL", "MariaDB", "SQLite", "MongoDB", "Firebase")},
				{Name: "Frontend", Position: 4, Items: list("Inertia", "React", "Vue", "Next.js", "Livewire", "Tailwind")},
				{Name: "Ops", Position: 5, Items: list("Linux", "Docker", "NGINX", "Bash", "OCI")},
				{Name: "ML", Position: 6, Items: list("PyTorch", "TensorFlow", "OpenCV")},
			})
		},
		func() error {
			return createAll(ctx, []models.Degree{
				{Title: "MS in Computer Science", School: "Jahangirnagar University", Period: "2025 — 2026", Grade: new("CGPA 3.64"), Position: 1},
				{Title: "BSc in CSE", School: "East West University", Period: "2020 — 2023", Grade: new("CGPA 3.53"), Position: 2},
			})
		},
		func() error {
			return createAll(ctx, []models.Publication{
				{
					Title: "Innovative Method for Alzheimer’s Disease Detection Using Convolutional Neural Networks",
					Venue: "ICIPCN 2023, Springer LNNS vol. 798", URL: new("https://doi.org/10.1007/978-981-99-7093-3_16"), Position: 1,
				},
			})
		},
	}

	for _, seed := range seeds {
		if err := seed(); err != nil {
			return err
		}
	}

	return nil
}

func createAll[T any](ctx context.Context, rows []T) error {
	for i := range rows {
		if err := model.Create(ctx, &rows[i]); err != nil {
			return err
		}
	}

	return nil
}

func list(items ...string) db.JSON[[]string] {
	return db.JSON[[]string]{V: items}
}
