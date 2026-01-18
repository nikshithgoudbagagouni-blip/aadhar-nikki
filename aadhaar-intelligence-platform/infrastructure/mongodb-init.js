// MongoDB Collections Configuration for Aadhaar Intelligence Platform

// Audit Logs Collection
db.createCollection("audit_logs", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["timestamp", "userId", "action"],
      properties: {
        _id: { bsonType: "objectId" },
        timestamp: { bsonType: "date" },
        userId: { bsonType: "string" },
        tokenId: { bsonType: "string" },
        action: { bsonType: "string" },
        endpoint: { bsonType: "string" },
        method: { bsonType: "string" },
        status: { bsonType: "int" },
        deviceFingerprint: { bsonType: "string" },
        ipAddress: { bsonType: "string" },
        requestData: { bsonType: "object" },
        responseTime: { bsonType: "int" }
      }
    }
  }
});

db.audit_logs.createIndex({ timestamp: -1 });
db.audit_logs.createIndex({ userId: 1 });

// Access Request Logs
db.createCollection("access_requests", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["timestamp", "userId", "serviceId"],
      properties: {
        _id: { bsonType: "objectId" },
        timestamp: { bsonType: "date" },
        userId: { bsonType: "string" },
        serviceId: { bsonType: "string" },
        permissions: { bsonType: "array" },
        location: { bsonType: "object" },
        approved: { bsonType: "bool" }
      }
    }
  }
});

db.access_requests.createIndex({ userId: 1, timestamp: -1 });

// Fraud Detection Events
db.createCollection("fraud_events", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["timestamp", "userId", "type"],
      properties: {
        _id: { bsonType: "objectId" },
        timestamp: { bsonType: "date" },
        userId: { bsonType: "string" },
        type: { bsonType: "string" },
        severity: { enum: ["low", "medium", "high"] },
        description: { bsonType: "string" },
        anomalyScore: { bsonType: "double" },
        action: { bsonType: "string" },
        resolved: { bsonType: "bool" }
      }
    }
  }
});

db.fraud_events.createIndex({ userId: 1, timestamp: -1 });
db.fraud_events.createIndex({ severity: 1 });

// System Events
db.createCollection("system_events");
db.system_events.createIndex({ timestamp: -1 });

// Performance Metrics
db.createCollection("metrics");
db.metrics.createIndex({ timestamp: -1 });

// Create TTL indexes for automatic deletion
db.audit_logs.createIndex({ timestamp: 1 }, { expireAfterSeconds: 7776000 });
db.fraud_events.createIndex({ timestamp: 1 }, { expireAfterSeconds: 15552000 });

print("✅ MongoDB collections initialized successfully!");
