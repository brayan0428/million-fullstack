using MongoDB.Bson.Serialization.Attributes;
using MongoDB.Bson;

namespace MillionBack.Domain.Entities
{
    public class Owner
    {
        [BsonId]
        public ObjectId IdOwner { get; set; }

        public string Name { get; set; } = null!;
        public string Address { get; set; } = null!;
        public string Photo { get; set; } = null!;
        public DateTime Birthday { get; set; }
    }

}
