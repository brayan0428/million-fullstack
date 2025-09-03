using Core.Entities;
using Microsoft.Extensions.Configuration;
using MongoDB.Driver;
using System;

namespace Infrastructure.Data
{
    public class MillionMongoContext
    {
        private readonly IMongoDatabase _database;

        public MillionMongoContext(IConfiguration configuration)
        {
            var connectionString = configuration.GetConnectionString("MongoDb");
            var mongoUrl = new MongoUrl(connectionString);
            var client = new MongoClient(mongoUrl);
            _database = client.GetDatabase(mongoUrl.DatabaseName);
        }

        public IMongoCollection<TEntity> GetCollection<TEntity>(string name)
        {
            return _database.GetCollection<TEntity>(name);
        }

        public IMongoCollection<Owner> Owners => _database.GetCollection<Owner>("Owners");
        public IMongoCollection<Property> Properties => _database.GetCollection<Property>("Properties");
        public IMongoCollection<User> Users => _database.GetCollection<User>("Users");
    }
}
