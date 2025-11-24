package event

import (
	"context"
	"fmt"
	"log"
	"ms_events/internal/domain/entity/event"
	"ms_events/internal/domain/repository"
	valueobject "ms_events/internal/domain/value-object"
	"ms_events/internal/infra/utils"
	"time"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb/types"
	"github.com/google/uuid"
)

type DynamoDBEventRepository struct {
	Client *dynamodb.Client
}

const tableName = "Events"

// DynamoDBEventRepository implementa a interface EventRepository usando o DynamoDB
// Os métodos abaixo são stubs e devem ser implementados conforme a modelagem da tabela no DynamoDB

var _ repository.EventRepository = (*DynamoDBEventRepository)(nil)

func (r *DynamoDBEventRepository) FindByID(id string) (*event.Event, error) {

	var err error
	var response event.Event
	out, err := r.Client.Query(context.TODO(), &dynamodb.QueryInput{
		TableName:              aws.String(tableName),
		KeyConditionExpression: aws.String("PartitionKey = :pk"),
		ExpressionAttributeValues: map[string]types.AttributeValue{
			":pk": &types.AttributeValueMemberS{Value: fmt.Sprintf("EVENT#%s", id)},
		},
	})

	if err != nil {
		return nil, err
	}

	if len(out.Items) == 0 {
		return nil, fmt.Errorf("event not found")
	}

	var location valueobject.EventLocation

	for _, item := range out.Items {
		skAttr, ok := item["SortKey"].(*types.AttributeValueMemberS)
		if !ok {
			continue
		}

		if skAttr.Value == "METADATA" {
			isoDate, _ := valueobject.NewIsoDate(utils.GetStringAttr(item, "Date"))
			response = event.Event{
				ID:               item["PartitionKey"].(*types.AttributeValueMemberS).Value,
				Name:             utils.GetStringAttr(item, "Name"),
				Description:      utils.GetStringAttr(item, "Description"),
				Date:             *isoDate,
				IsPublicLocation: utils.GetBoolAttr(item, "IsPublicLocation"),
				Tags:             utils.GetStringSliceAttr(item, "Tags"),
				CreatedAt:        utils.GetIsoDateAttr(item, "CreatedAt"),
				UpdatedAt:        utils.GetIsoDateAttr(item, "UpdatedAt"),
				ItsPublic:        utils.GetBoolAttr(item, "ItsPublic"),
				OrganizerID:      utils.GetStringAttr(item, "OrganizerID"),
			}
		} else if skAttr.Value == "LOCATION" {
			location = valueobject.EventLocation{
				Latitude:   utils.GetFloat64Attr(item, "Latitude"),
				Longitude:  utils.GetFloat64Attr(item, "Longitude"),
				Address:    utils.GetStringAttr(item, "Address"),
				City:       utils.GetStringAttr(item, "City"),
				State:      utils.GetStringAttr(item, "State"),
				Country:    utils.GetStringAttr(item, "Country"),
				PostalCode: utils.GetStringAttr(item, "PostalCode"),
				Number:     utils.GetStringAttr(item, "Number"),
				Complement: utils.GetStringAttr(item, "Complement"),
				Note:       utils.GetStringAttr(item, "Note"),
			}
		}
	}

	response.Location = location

	return &response, nil
}

func (r *DynamoDBEventRepository) Create(ev *event.Event) (string, error) {
	newUUID, err := uuid.NewRandom()
	if err != nil {
		fmt.Println("Erro ao gerar UUID:", err)
		log.Fatalf("failed to put item, %v", err)
	}

	uuidString := "EVENT#" + newUUID.String()
	now := time.Now().UTC()
	isoDate := now.Format(time.RFC3339)

	if err != nil {
		return "", err
	}

	var writeReqs []types.WriteRequest

	writeReqs = append(writeReqs, types.WriteRequest{
		PutRequest: &types.PutRequest{
			Item: map[string]types.AttributeValue{
				"PartitionKey":     &types.AttributeValueMemberS{Value: uuidString},
				"SortKey":          &types.AttributeValueMemberS{Value: "METADATA"},
				"OrganizerID":      &types.AttributeValueMemberS{Value: ev.OrganizerID},
				"Name":             &types.AttributeValueMemberS{Value: ev.Name},
				"Description":      &types.AttributeValueMemberS{Value: ev.Description},
				"Date":             &types.AttributeValueMemberS{Value: ev.Date.Date},
				"IsPublicLocation": &types.AttributeValueMemberBOOL{Value: ev.IsPublicLocation},
				"Tags":             &types.AttributeValueMemberSS{Value: ev.Tags},
				"CreatedAt":        &types.AttributeValueMemberS{Value: isoDate},
				"UpdatedAt":        &types.AttributeValueMemberS{Value: ""},
				"ItsPublic":        &types.AttributeValueMemberBOOL{Value: ev.ItsPublic},
			},
		},
	},
		types.WriteRequest{
			PutRequest: &types.PutRequest{
				Item: map[string]types.AttributeValue{
					"PartitionKey": &types.AttributeValueMemberS{Value: uuidString},
					"SortKey":      &types.AttributeValueMemberS{Value: "LOCATION"},
					"Latitude":     &types.AttributeValueMemberN{Value: fmt.Sprintf("%f", ev.Location.Latitude)},
					"Longitude":    &types.AttributeValueMemberN{Value: fmt.Sprintf("%f", ev.Location.Longitude)},
					"Address":      &types.AttributeValueMemberS{Value: ev.Location.Address},
					"City":         &types.AttributeValueMemberS{Value: ev.Location.City},
					"State":        &types.AttributeValueMemberS{Value: ev.Location.State},
					"Country":      &types.AttributeValueMemberS{Value: ev.Location.Country},
					"PostalCode":   &types.AttributeValueMemberS{Value: ev.Location.PostalCode},
					"Note":         &types.AttributeValueMemberS{Value: ev.Location.Note},
					"Number":       &types.AttributeValueMemberS{Value: ev.Location.Number},
					"Complement":   &types.AttributeValueMemberS{Value: ev.Location.Complement},
				},
			},
		},
	)

	_, err = r.Client.BatchWriteItem(context.TODO(), &dynamodb.BatchWriteItemInput{
		RequestItems: map[string][]types.WriteRequest{
			tableName: writeReqs,
		},
	})

	if err != nil {
		return "", err
	}

	fmt.Println("Item adicionado com sucesso na tabela Event!")
	return uuidString, nil
}

func (r *DynamoDBEventRepository) Update(ev *event.Event) error {
	// TODO: Implementar atualização de evento no DynamoDB
	return nil
}

func (r *DynamoDBEventRepository) Delete(id string) error {
	// TODO: Implementar remoção de evento no DynamoDB
	return nil
}

func (r *DynamoDBEventRepository) FindByOrganizerID(organizerID string) ([]*event.Event, error) {
	// TODO: Implementar busca por organizador no DynamoDB
	return nil, nil
}

func (r *DynamoDBEventRepository) FindByFilter(partitionKey *string, sortKeyPrefix *string) ([]*event.Event, error) {
	out, err := r.Client.Scan(context.TODO(), &dynamodb.ScanInput{
		TableName: aws.String(tableName),
	})

	if err != nil {
		return nil, err
	}

	events := make(map[string]*event.Event)

	for _, item := range out.Items {
		pk, ok := item["PartitionKey"].(*types.AttributeValueMemberS)
		if !ok {
			continue
		}

		if _, exists := events[pk.Value]; !exists {
			events[pk.Value] = &event.Event{ID: pk.Value}
		}

		sk, ok := item["SortKey"].(*types.AttributeValueMemberS)
		if !ok {
			continue
		}

		if sk.Value == "METADATA" {
			isoDate, _ := valueobject.NewIsoDate(utils.GetStringAttr(item, "Date"))
			events[pk.Value].Name = utils.GetStringAttr(item, "Name")
			events[pk.Value].Description = utils.GetStringAttr(item, "Description")
			events[pk.Value].Date = *isoDate
			events[pk.Value].IsPublicLocation = utils.GetBoolAttr(item, "IsPublicLocation")
			events[pk.Value].Tags = utils.GetStringSliceAttr(item, "Tags")
			events[pk.Value].CreatedAt = utils.GetIsoDateAttr(item, "CreatedAt")
			events[pk.Value].UpdatedAt = utils.GetIsoDateAttr(item, "UpdatedAt")
			events[pk.Value].ItsPublic = utils.GetBoolAttr(item, "ItsPublic")
			events[pk.Value].OrganizerID = utils.GetStringAttr(item, "OrganizerID")
		} else if sk.Value == "LOCATION" {
			events[pk.Value].Location = valueobject.EventLocation{
				Latitude:   utils.GetFloat64Attr(item, "Latitude"),
				Longitude:  utils.GetFloat64Attr(item, "Longitude"),
				Address:    utils.GetStringAttr(item, "Address"),
				City:       utils.GetStringAttr(item, "City"),
				State:      utils.GetStringAttr(item, "State"),
				Country:    utils.GetStringAttr(item, "Country"),
				PostalCode: utils.GetStringAttr(item, "PostalCode"),
				Number:     utils.GetStringAttr(item, "Number"),
				Complement: utils.GetStringAttr(item, "Complement"),
				Note:       utils.GetStringAttr(item, "Note"),
			}
		}
	}

	var result []*event.Event
	for _, ev := range events {
		result = append(result, ev)
	}

	return result, nil
}
