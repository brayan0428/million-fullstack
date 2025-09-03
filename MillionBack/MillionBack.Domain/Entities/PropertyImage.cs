using MongoDB.Bson.Serialization.Attributes;
using MongoDB.Bson;

namespace MillionBack.Domain.Entities
{
    public class PropertyImage
    {
        [BsonId]
        public ObjectId IdPropertyImage { get; set; }

        [BsonRepresentation(BsonType.ObjectId)]
        public string IdProperty { get; set; } = null!;

        public string File { get; set; } = null!;
        public bool Enabled { get; set; }
    }
}
