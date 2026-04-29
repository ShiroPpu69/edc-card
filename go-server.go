package main

import (
	"log"
	"net/http"
	"os"
	"path/filepath"
	"strings"
)

func main() {
	root, err := filepath.Abs("out")
	if err != nil {
		log.Fatal(err)
	}

	host := getenv("HOST", "127.0.0.1")
	port := getenv("PORT", "4173")
	addr := host + ":" + port

	http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		cleanPath := strings.TrimLeft(filepath.Clean(r.URL.Path), `/\`)
		filePath := filepath.Join(root, cleanPath)
		wantsRsc := r.URL.Query().Has("_rsc") || strings.HasSuffix(cleanPath, ".txt")

		if !strings.HasPrefix(filePath, root) {
			http.NotFound(w, r)
			return
		}

		if info, err := os.Stat(filePath); err == nil && info.IsDir() {
			if wantsRsc {
				filePath = filepath.Join(filePath, "index.txt")
			} else {
				filePath = filepath.Join(filePath, "index.html")
			}
		}

		if _, err := os.Stat(filePath); err != nil {
			if wantsRsc {
				filePath = filepath.Join(root, "index.txt")
			} else {
				filePath = filepath.Join(root, "index.html")
			}
		}

		http.ServeFile(w, r, filePath)
	})

	log.Printf("EDC card app running at http://%s", addr)
	log.Fatal(http.ListenAndServe(addr, nil))
}

func getenv(key string, fallback string) string {
	value := strings.TrimSpace(os.Getenv(key))
	if value == "" {
		return fallback
	}
	return value
}
