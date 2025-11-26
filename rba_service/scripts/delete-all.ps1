$containerName = "foodiego_kafka"
$bootstrapServer = "localhost:9092"

# Get all topics
$topics = docker exec -i $containerName /opt/kafka/bin/kafka-topics.sh `
    --bootstrap-server $bootstrapServer `
    --list

if ([string]::IsNullOrWhiteSpace($topics)) {
    Write-Host "No topics found."
    exit
}

$topicList = $topics.Split("`n") | ForEach-Object { $_.Trim() } | Where-Object { $_ -ne "" }

foreach ($topic in $topicList) {
    Write-Host "Deleting topic: $topic ..."
    docker exec -i $containerName /opt/kafka/bin/kafka-topics.sh `
        --bootstrap-server $bootstrapServer `
        --delete `
        --topic $topic
}