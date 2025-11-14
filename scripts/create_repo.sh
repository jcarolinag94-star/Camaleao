#!/bin/bash
# Script helper: inicializa repositório git e faz o primeiro commit.
# Uso:
#   ./create_repo.sh <remote_git_url>
# Exemplo:
#   ./create_repo.sh git@github.com:username/entrelinhas.git

if [ -z "$1" ]; then
  echo "Uso: $0 <remote_git_url>"
  exit 1
fi
REMOTE=$1
git init
git add .
git commit -m "Initial commit - Entre Linhas e Silencios"
git branch -M main
git remote add origin $REMOTE
git push -u origin main
echo "Repo inicializado e push realizado (se credenciais estiverem configuradas)."
