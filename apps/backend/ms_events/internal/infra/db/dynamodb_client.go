package db

import (
	"context"
	"log"
	"sync"

	"github.com/aws/aws-sdk-go-v2/config"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb"
)

var (
	clientInstance *dynamodb.Client
	once           sync.Once
)

func GetDynamoDBClient() *dynamodb.Client {
	once.Do(func() {

		// Carrega as configurações da AWS a partir do ambiente (AWS CLI credentials)
		cfg, err := config.LoadDefaultConfig(context.TODO(), config.WithRegion("us-east-1"))
		if err != nil {
			log.Fatalf("unable to load SDK config, %v", err)
		}

		// Cria um cliente DynamoDB
		clientInstance = dynamodb.NewFromConfig(cfg)
	})
	return clientInstance
}
