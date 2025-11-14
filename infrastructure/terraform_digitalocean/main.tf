# Terraform config for DigitalOcean (basic example)
# Requirements: set DO_TOKEN as an environment variable before `terraform init`
provider "digitalocean" {
  token = var.do_token
}

variable "do_token" {}
variable "region" { default = "nyc3" }
variable "project_name" { default = "entre-linhas-project" }

resource "digitalocean_project" "project" {
  name = var.project_name
  description = "Infra for Entre Linhas e Silencios"
  purpose = "Web Application"
  environment = "production"
}

resource "digitalocean_database_cluster" "mongo" {
  name       = "entrelinhas-mongo"
  engine     = "mongo"
  version    = "6"
  size       = "db-s-1vcpu-1gb"
  region     = var.region
  node_count = 1
}

resource "digitalocean_droplet" "web" {
  image  = "docker-22-04"
  name   = "entrelinhas-web"
  region = var.region
  size   = "s-1vcpu-1gb"
  tags   = ["entrelinhas"]
  ssh_keys = []
  user_data = <<-EOF
#!/bin/bash
apt-get update
apt-get install -y docker.io docker-compose
cd /root
# clone your repo and run docker-compose (configure repo URL)
# git clone <REPO_URL> app && cd app && docker-compose -f docker-compose.prod.yml up -d --build
EOF
}
