# 🧭 Microservice Routing Documentation

This document provides a comprehensive reference for all HTTP and gRPC endpoints across all microservices in the FOODIEGO system.

---

## Routing Table

Below is the routing matrix for every core service.
All services run on localhost in development mode.

💡 Tip: HTTP ports are 800x and gRPC ports are 500x for easy mapping.

| Service Name       | HTTP URL              | gRPC URL       |
| ------------------ | --------------------- | -------------- |
| admin-service      | http://localhost:8000 | localhost:5000 |
| user-service       | http://localhost:8001 | localhost:5001 |
| restaurant-service | http://localhost:8002 | localhost:5002 |
| partner-service    | http://localhost:8003 | localhost:5003 |
| worker-service     | http://localhost:8004 | localhost:5004 |
| payment-service    | N/A                   | localhost:5005 |
| order-service      | N/A                   | localhost:5006 |
| gateway-service    | ws://localhost:8007   | localhost:5007 |
| location-service   | N/A                   | localhost:5008 |
| search-service     | http://localhost:8009 | localhost:5009 |
