using MongoDB.Bson.Serialization.Attributes;
using MongoDB.Bson;
using System;


namespace Core.Entities
{
    public class Property
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string Id { get; set; } = string.Empty;

        [BsonElement("name")]
        public string Name { get; set; } = string.Empty;

        [BsonElement("address")]
        public string Address { get; set; } = string.Empty;

        [BsonElement("price")]
        public decimal Price { get; set; }

        [BsonElement("codeInternal")]
        public string CodeInternal { get; set; } = string.Empty;

        [BsonElement("year")]
        public int Year { get; set; }

        [BsonElement("image")]
        public string Image { get; set;} = string.Empty;

        [BsonRepresentation(BsonType.ObjectId)]
        [BsonElement("ownerId")]
        public string OwnerId { get; set; } = string.Empty;
    }
}
