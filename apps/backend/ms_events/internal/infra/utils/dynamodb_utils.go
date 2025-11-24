package utils

import (
	valueobject "ms_events/internal/domain/value-object"
	"strconv"

	"github.com/aws/aws-sdk-go-v2/service/dynamodb/types"
)

// GetStringAttr retorna o valor string de um atributo do DynamoDB
func GetStringAttr(item map[string]types.AttributeValue, key string) string {
	if v, ok := item[key]; ok {
		if s, ok := v.(*types.AttributeValueMemberS); ok {
			return s.Value
		}
	}
	return ""
}

// GetStringAttr retorna o valor string de um atributo do DynamoDB
func GetIsoDateAttr(item map[string]types.AttributeValue, key string) valueobject.IsoDate {
	if v, ok := item[key]; ok {
		if s, ok := v.(*types.AttributeValueMemberS); ok {
			if s.Value == "" {
				return valueobject.IsoDate{}
			}
			isoDate, err := valueobject.NewIsoDate(s.Value)
			if err != nil {
				// Trate o erro de conversão, talvez logando ou retornando um valor padrão
				return valueobject.IsoDate{} // ou alguma outra forma de tratamento de erro
			}
			return *isoDate
		}
	}
	return valueobject.IsoDate{}
}

func GetFloat64Attr(item map[string]types.AttributeValue, key string) float64 {
	if v, ok := item[key]; ok {
		if n, ok := v.(*types.AttributeValueMemberN); ok {
			f, err := strconv.ParseFloat(n.Value, 64)
			if err == nil {
				return f
			}
		}
	}
	return 0
}

// GetBoolAttr retorna o valor bool de um atributo do DynamoDB
func GetBoolAttr(item map[string]types.AttributeValue, key string) bool {
	if v, ok := item[key]; ok {
		if b, ok := v.(*types.AttributeValueMemberBOOL); ok {
			return b.Value
		}
	}
	return false
}

// GetFloatAttr retorna o valor float64 de um atributo aninhado do DynamoDB
func GetFloatAttr(item map[string]types.AttributeValue, mapKey, key string) float64 {
	if m, ok := item[mapKey].(*types.AttributeValueMemberM); ok {
		if v, ok := m.Value[key]; ok {
			if n, ok := v.(*types.AttributeValueMemberN); ok {
				f, _ := strconv.ParseFloat(n.Value, 64)
				return f
			}
		}
	}
	return 0
}

// GetMapStringAttr retorna o valor string de um atributo aninhado do DynamoDB
func GetMapStringAttr(item map[string]types.AttributeValue, mapKey, key string) string {
	if m, ok := item[mapKey].(*types.AttributeValueMemberM); ok {
		if v, ok := m.Value[key]; ok {
			if s, ok := v.(*types.AttributeValueMemberS); ok {
				return s.Value
			}
		}
	}
	return ""
}

// GetStringSliceAttr retorna um slice de strings de um atributo SS do DynamoDB
func GetStringSliceAttr(item map[string]types.AttributeValue, key string) []string {
	if v, ok := item[key]; ok {
		if ss, ok := v.(*types.AttributeValueMemberSS); ok {
			return ss.Value
		}
	}
	return nil
}

// GetStringSliceFromListAttr retorna um slice de strings de um atributo L do DynamoDB
func GetStringSliceFromListAttr(item map[string]types.AttributeValue, key string) []string {
	if v, ok := item[key]; ok {
		if l, ok := v.(*types.AttributeValueMemberL); ok {
			result := make([]string, 0, len(l.Value))
			for _, elem := range l.Value {
				if s, ok := elem.(*types.AttributeValueMemberS); ok {
					result = append(result, s.Value)
				}
			}
			return result
		}
	}
	return nil
}

// GetIntSliceFromListAttr retorna um slice de int de um atributo L do DynamoDB
func GetIntSliceFromListAttr(item map[string]types.AttributeValue, key string) []int {
	if v, ok := item[key]; ok {
		if l, ok := v.(*types.AttributeValueMemberL); ok {
			result := make([]int, 0, len(l.Value))
			for _, elem := range l.Value {
				if n, ok := elem.(*types.AttributeValueMemberN); ok {
					if i, err := strconv.Atoi(n.Value); err == nil {
						result = append(result, i)
					}
				}
			}
			return result
		}
	}
	return nil
}
