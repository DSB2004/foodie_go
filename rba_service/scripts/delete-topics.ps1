
$containerName = "foodiego_kafka"

$bootstrapServer = "localhost:9092"

$topics = @(
    @{ Name = "test-topic"; Partitions = 1; ReplicationFactor = 1 },
    @{ Name = "phone.update"; Partitions = 2; ReplicationFactor = 1 },
    @{ Name = "image.upload"; Partitions = 5; ReplicationFactor = 1 }
)

foreach ($topic in $topics) {
    Write-Host "Deleting topic: $($topic.Name)..."

    docker exec -i $containerName /opt/kafka/bin/kafka-topics.sh `
        --delete `
        --topic $($topic.Name) `
        --bootstrap-server $bootstrapServer `
}
