package br.com.seuprojeto.ms_user.adapters.outbound.dynamodb;

import br.com.seuprojeto.ms_user.domain.model.User;
import br.com.seuprojeto.ms_user.domain.port.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Primary;
import org.springframework.stereotype.Repository;
import software.amazon.awssdk.services.dynamodb.DynamoDbClient;
import software.amazon.awssdk.services.dynamodb.model.*;

import java.time.format.DateTimeFormatter;
import java.util.*;

@Repository
@Primary
public class DynamoDbUserRepository implements UserRepository {

    private final DynamoDbClient dynamoDbClient;
    private final String tableName;
    private final DateTimeFormatter formatter = DateTimeFormatter.ISO_LOCAL_DATE;
    
    // Constante para a SortKey
    private static final String METADATA_SORT_KEY = "METADATA";

    public DynamoDbUserRepository(DynamoDbClient dynamoDbClient,
                                  @Value("${aws.dynamodb.table-name}") String tableName) {
        this.dynamoDbClient = dynamoDbClient;
        this.tableName = tableName;
    }

    @Override
    public User save(User user) {
        if (user.getId() == null) {
            user = new User(UUID.randomUUID(), user.getName(), user.getEmail(), user.getPassword(), user.getBirthday());
        }

        String partitionKey = "USER#" + user.getId().toString();

        Map<String, AttributeValue> item = new HashMap<>();
        item.put("PartitionKey", AttributeValue.builder().s(partitionKey).build());
        item.put("SortKey", AttributeValue.builder().s(METADATA_SORT_KEY).build());
        item.put("id", AttributeValue.builder().s(user.getId().toString()).build());
        item.put("name", AttributeValue.builder().s(user.getName()).build());
        item.put("email", AttributeValue.builder().s(user.getEmail()).build());
        item.put("password", AttributeValue.builder().s(user.getPassword()).build());
        
        if (user.getBirthday() != null) {
            item.put("birthday", AttributeValue.builder().s(user.getBirthday().format(formatter)).build());
        }

        dynamoDbClient.putItem(PutItemRequest.builder()
                .tableName(tableName)
                .item(item)
                .build());

        return user;
    }

    @Override
    public List<User> findAll() {
        // Usar scan com filter para buscar apenas itens com SK = "METADATA"
        ScanRequest scanRequest = ScanRequest.builder()
                .tableName(tableName)
                .filterExpression("SK = :sk")
                .expressionAttributeValues(Map.of(
                    ":sk", AttributeValue.builder().s(METADATA_SORT_KEY).build()
                ))
                .build();
        
        ScanResponse response = dynamoDbClient.scan(scanRequest);

        List<User> users = new ArrayList<>();
        for (Map<String, AttributeValue> item : response.items()) {
            users.add(mapToUser(item));
        }
        return users;
    }

    @Override
    public Optional<User> findById(UUID id) {
        String partitionKey = "USER#" + id.toString();
        
        Map<String, AttributeValue> key = Map.of(
            "PartitionKey", AttributeValue.builder().s(partitionKey).build(),
            "SortKey", AttributeValue.builder().s(METADATA_SORT_KEY).build()
        );

        GetItemResponse response = dynamoDbClient.getItem(GetItemRequest.builder()
                .tableName(tableName)
                .key(key)
                .build());

        return response.hasItem() ? Optional.of(mapToUser(response.item())) : Optional.empty();
    }

    @Override
    public Optional<User> findByEmail(String email) {
        // TODO: Criar GSI para consulta eficiente por email com PK/SK
        ScanRequest scanRequest = ScanRequest.builder()
                .tableName(tableName)
                .filterExpression("SortKey = :sk AND email = :email")
                .expressionAttributeValues(Map.of(
                    ":sk", AttributeValue.builder().s(METADATA_SORT_KEY).build(),
                    ":email", AttributeValue.builder().s(email).build()
                ))
                .build();
        
        ScanResponse response = dynamoDbClient.scan(scanRequest);

        return response.items().stream()
                .map(this::mapToUser)
                .findFirst();
    }

    @Override
    public void updatePassword(UUID id, String password) {
        String partitionKey = "USER#" + id.toString();
        
        Map<String, AttributeValue> key = Map.of(
            "PartitionKey", AttributeValue.builder().s(partitionKey).build(),
            "SortKey", AttributeValue.builder().s(METADATA_SORT_KEY).build()
        );

        dynamoDbClient.updateItem(UpdateItemRequest.builder()
                .tableName(tableName)
                .key(key)
                .updateExpression("SET password = :p")
                .expressionAttributeValues(Map.of(":p", AttributeValue.builder().s(password).build()))
                .build());
    }

    @Override
    public void deleteById(UUID id) {
        String partitionKey = "USER#" + id.toString();
        
        Map<String, AttributeValue> key = Map.of(
            "PartitionKey", AttributeValue.builder().s(partitionKey).build(),
            "SortKey", AttributeValue.builder().s(METADATA_SORT_KEY).build()
        );

        dynamoDbClient.deleteItem(DeleteItemRequest.builder()
                .tableName(tableName)
                .key(key)
                .build());
    }

    private User mapToUser(Map<String, AttributeValue> item) {
        java.time.LocalDate birthday = null;
        if (item.containsKey("birthday") && item.get("birthday").s() != null) {
            birthday = java.time.LocalDate.parse(item.get("birthday").s(), formatter);
        }

        return new User(
                UUID.fromString(item.get("id").s()),
                item.get("name").s(),
                item.get("email").s(),
                item.get("password").s(),
                birthday
        );
    }
}