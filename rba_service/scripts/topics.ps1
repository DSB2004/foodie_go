
$containerName = "foodiego_kafka"

$bootstrapServer = "localhost:9092"

$topics = @(
    @{ Name = "test-topic"; Partitions = 1; ReplicationFactor = 1 },
    @{ Name = "phone.update"; Partitions = 2; ReplicationFactor = 1 },
    @{ Name = "image.upload"; Partitions = 5; ReplicationFactor = 1 }
    @{ Name = "restaurant.registered"; Partitions = 1; ReplicationFactor = 1 }
    @{ Name = "restaurant.disable"; Partitions = 1; ReplicationFactor = 1 }
    @{ Name = "partner.registered"; Partitions = 1; ReplicationFactor = 1 }
    @{ Name = "partner.disable"; Partitions = 1; ReplicationFactor = 1 }


    # order event

    @{ Name = "order.placed"; Partitions = 5; ReplicationFactor = 1 } #  used by restaurant ,gateway and order
    @{ Name = "restaurant.accepted"; Partitions = 2; ReplicationFactor = 1 } #  used by gateway and order
    @{ Name = "restaurant.rejected"; Partitions = 2; ReplicationFactor = 1 } #  used by gateway and order

    @{ Name = "driver.requested"; Partitions = 2; ReplicationFactor = 1 },  #  used by partner
    @{ Name = "driver.accepted"; Partitions = 4; ReplicationFactor = 1 },   # used by gateway and order

    @{ Name = "order.ready"; Partitions = 4; ReplicationFactor = 1 },  #  used by gateway and order
    @{ Name = "order.picked"; Partitions = 4; ReplicationFactor = 1 },  #  used by gateway and order
    @{ Name = "order.delivered"; Partitions = 4; ReplicationFactor = 1 }  #  used by gateway and order
 

   @{ Name = "payment.initialize"; Partitions = 3; ReplicationFactor = 1 },  #  used by partner
   @{ Name = "payment.verified"; Partitions = 1; ReplicationFactor = 1 }  # used by gateway and order

    


)

foreach ($topic in $topics) {
    Write-Host "Creating topic: $($topic.Name)..."

    docker exec -i $containerName /opt/kafka/bin/kafka-topics.sh `
        --create `
        --topic $($topic.Name) `
        --bootstrap-server $bootstrapServer `
        --partitions $($topic.Partitions) `
        --replication-factor $($topic.ReplicationFactor)
}
