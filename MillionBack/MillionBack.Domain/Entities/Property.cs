using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace MillionBack.Domain.Entities
{
    public class Property
    {
        [BsonId]
        public ObjectId IdProperty { get; set; }

        public string Name { get; set; } = null!;
        public string Address { get; set; } = null!;
        public decimal Price { get; set; }
        public string CodeInternal { get; set; } = null!;
        public int Year { get; set; }

        [BsonRepresentation(BsonType.ObjectId)]
        public string IdOwner { get; set; } = null!;
    }

}
