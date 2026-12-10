#!/usr/bin/env bash
# 一键推送到 GitHub 并开启 Pages 的辅助脚本
# 用法：./deploy.sh <你的GitHub用户名> <仓库名> [PersonalAccessToken]
# 若不传 Token，脚本会用 gh CLI 的登录态；也可先手动 gh auth login
set -euo pipefail

USER_NAME="${1:-}"
REPO="${2:-shitu-app}"
TOKEN="${3:-}"

if [ -z "$USER_NAME" ]; then
  echo "用法: ./deploy.sh <GitHub用户名> <仓库名> [Token]"
  exit 1
fi

cd "$(dirname "$0")"

if [ -n "$TOKEN" ]; then
  REMOTE="https://${TOKEN}@github.com/${USER_NAME}/${REPO}.git"
else
  REMOTE="https://github.com/${USER_NAME}/${REPO}.git"
fi

# 提交现有改动
git add -A
if ! git diff --cached --quiet; then
  git commit -m "init: 图纸识图宝典 PWA"
fi

# 设置远程并推送
git remote remove origin 2>/dev/null || true
git remote add origin "$REMOTE"
git branch -M main
git push -u origin main

echo ""
echo "=========================================="
echo "推送完成！接下来开启 GitHub Pages："
echo "  1. 打开 https://github.com/${USER_NAME}/${REPO}/settings/pages"
echo "  2. Source 选择 main 分支 / (root)，保存"
echo "  3. 访问 https://${USER_NAME}.github.io/${REPO}/"
echo "=========================================="
