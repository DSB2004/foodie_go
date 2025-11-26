docker volume ls -q | ForEach-Object { docker volume rm $_ }
