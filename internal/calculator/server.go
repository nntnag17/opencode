package calculator

import (
	"embed"
	"net/http"
)

//go:embed static/index.html
var content embed.FS

// htmlContent is read once at init since embedded content is immutable.
var htmlContent []byte

func init() {
	var err error
	htmlContent, err = content.ReadFile("static/index.html")
	if err != nil {
		panic("failed to read embedded calculator HTML: " + err.Error())
	}
}

// Handler returns an http.Handler that serves the calculator UI.
func Handler() http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path != "/" {
			http.NotFound(w, r)
			return
		}
		w.Header().Set("Content-Type", "text/html; charset=utf-8")
		w.Write(htmlContent)
	})
}

// StartServer starts the calculator HTTP server on the given address.
func StartServer(addr string) error {
	srv := &http.Server{
		Addr:    addr,
		Handler: Handler(),
	}
	return srv.ListenAndServe()
}
