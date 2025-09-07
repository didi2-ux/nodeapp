# backend/api.R
#1. Chargement des librairies
library(plumber)
library(jsonlite)

#2. Middleware CORS permet à des applications front-end (ex. React, Vue) d’appeler l’API depuis un autre domaine.
cors <- function(req, res) {
  res$setHeader("Access-Control-Allow-Origin", "*")
  res$setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
  res$setHeader("Access-Control-Allow-Headers", "Content-Type")
  if (req$REQUEST_METHOD == "OPTIONS") return(list())
  forward()
}
#3. Endpoint : Vérification du serveur

function() {
  list(ok = TRUE, time = as.character(Sys.time()))
}

#4. Endpoint : Lancer le pipeline RNA-seq
function(req, res) {
  source("pipeline.r")  

  body <- tryCatch(fromJSON(req$postBody), error = function(e) list())

  counts_path <- body$counts_path %||% NULL
  out_dir     <- body$out_dir     %||% "outputs"

  if (is.null(counts_path)) {
    result <- run_rnaseq_pipeline(out_dir = out_dir)
  } else {
    result <- run_rnaseq_pipeline(counts_path = counts_path, out_dir = out_dir)
  }
  result
}
#5. Endpoint : Lister les fichiers générés

function() {
  dir.create("outputs", showWarnings = FALSE)
  list(files = list.files("outputs", full.names = TRUE))
}

#6. Endpoint : Télécharger un fichier
function(path="") {
  if (path == "" || !file.exists(path)) {
    return(list(error = "Fichier introuvable"))
  }
  include_file(path)
}
