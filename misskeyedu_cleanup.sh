#!/bin/bash
# misskeyedu cleanup script
set -e

echo "停止中のMisskeyEduコンテナを削除します..."
docker compose down

# 存在するボリュームだけを削除
VOLUMES=("misskey-edu_postgres-data" "misskey-edu_redis-data")

for V in "${VOLUMES[@]}"; do
    if docker volume ls -q | grep -q "^${V}$"; then
        echo "ボリューム ${V} を削除中..."
        docker volume rm "${V}"
    else
        echo "ボリューム ${V} は存在しません"
    fi
done

echo "完了！"
