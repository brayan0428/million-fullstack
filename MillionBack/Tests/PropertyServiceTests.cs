using Moq;
using NUnit.Framework;
using Services;
using Core.Entities;
using Core.Interfaces.Repositories;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace MillionBack.Tests
{
    [TestFixture]
    public class PropertyServiceTests
    {
        private Mock<IPropertyRepository> _mockPropertyRepository;
        private Mock<IOwnerRepository> _mockOwnerRepository;
        private PropertyService _propertyService;

        [SetUp]
        public void Setup()
        {
            _mockPropertyRepository = new Mock<IPropertyRepository>();
            _mockOwnerRepository = new Mock<IOwnerRepository>();
            _propertyService = new PropertyService(_mockPropertyRepository.Object, _mockOwnerRepository.Object);
        }

        [Test]
        public async Task GetAll_ReturnsAllProperties()
        {
            var properties = new List<Property>
            {
                new Property { Name = "Propiedad 1", Address = "Calle 1" },
                new Property { Name = "Propiedad 2", Address = "Calle 2" }
            };

            _mockPropertyRepository
                .Setup(repo => repo.GetAllAsync())
                .ReturnsAsync(properties);

            var result = await _propertyService.GetAll();

            Assert.IsNotNull(result);
            Assert.AreEqual(2, ((List<Property>)result).Count);
            Assert.AreEqual("Propiedad 1", ((List<Property>)result)[0].Name);
        }

        [Test]
        public async Task GetAll_WhenNoProperties_ReturnsEmptyList()
        {
            _mockPropertyRepository
                .Setup(repo => repo.GetAllAsync())
                .ReturnsAsync(new List<Property>());

            var result = await _propertyService.GetAll();

            Assert.IsNotNull(result);
            Assert.IsEmpty(result);
        }
    }
}
